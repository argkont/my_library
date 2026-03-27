import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { utilityMap } from '../utils/registry.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get source file path for a utility
function getSourcePath(utility: string): string {
  const info = utilityMap[utility];
  if (!info) return '';

  return path.join(__dirname, '../../src', info.category, `${utility}.ts`);
}

// Detect project type and structure
function detectProject(): { type: 'next' | 'react' | 'node'; srcDir: string } {
  const cwd = process.cwd();

  // Check for Next.js
  if (fs.existsSync(path.join(cwd, 'next.config.js')) ||
      fs.existsSync(path.join(cwd, 'next.config.mjs')) ||
      fs.existsSync(path.join(cwd, 'next.config.ts'))) {
    return {
      type: 'next',
      srcDir: fs.existsSync(path.join(cwd, 'src')) ? 'src' : '.'
    };
  }

  // Check for React
  if (fs.existsSync(path.join(cwd, 'vite.config.ts')) ||
      fs.existsSync(path.join(cwd, 'vite.config.js')) ||
      fs.existsSync(path.join(cwd, 'index.html'))) {
    return {
      type: 'react',
      srcDir: fs.existsSync(path.join(cwd, 'src')) ? 'src' : '.'
    };
  }

  return { type: 'node', srcDir: '.' };
}

interface AddOptions {
  dir?: string;
}

export async function addCommand(utility: string, options: AddOptions): Promise<void> {
  const project = detectProject();
  const targetDir = path.join(process.cwd(), project.srcDir, options.dir || 'lib/utils');

  // Handle "all" special case
  if (utility === 'all') {
    console.log('Adding all utilities...\n');
    const allUtilities = Object.keys(utilityMap);
    for (const util of allUtilities) {
      await addSingleUtility(util, targetDir, project.type);
    }
    return;
  }

  // Handle wildcards
  if (utility.includes('/*')) {
    const category = utility.replace('/*', '');
    const utilities = Object.entries(utilityMap)
      .filter(([_, info]) => info.category === category)
      .map(([name]) => name);

    console.log(`Adding all utilities from category: ${category}`);
    for (const util of utilities) {
      await addSingleUtility(util, targetDir, project.type);
    }
    return;
  }

  // Single utility
  await addSingleUtility(utility, targetDir, project.type);
}

async function addSingleUtility(
  utility: string,
  targetDir: string,
  projectType: 'next' | 'react' | 'node'
): Promise<void> {
  const info = utilityMap[utility];

  if (!info) {
    console.error(`❌ Utility "${utility}" not found. Run "my-library list" to see available utilities.`);
    process.exit(1);
  }

  const sourcePath = getSourcePath(utility);

  if (!fs.existsSync(sourcePath)) {
    // Try to read from index.ts
    const indexPath = path.join(__dirname, '../../src', info.category, 'index.ts');
    if (!fs.existsSync(indexPath)) {
      console.error(`❌ Source file not found for "${utility}"`);
      process.exit(1);
    }

    // Extract the utility from index.ts
    const indexContent = fs.readFileSync(indexPath, 'utf-8');
    const utilityContent = extractUtilityFromIndex(indexContent, utility);

    if (!utilityContent) {
      console.error(`❌ Could not extract "${utility}" from index file`);
      process.exit(1);
    }

    // Create target directory
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
      console.log(`📁 Created ${targetDir}`);
    }

    // Write file
    const targetPath = path.join(targetDir, `${utility}.ts`);
    fs.writeFileSync(targetPath, utilityContent);
    console.log(`✅ Added ${targetPath}`);
    return;
  }

  // Read source file
  let content = fs.readFileSync(sourcePath, 'utf-8');

  // Add "use client" directive for hooks in Next.js
  if (info.category === 'hooks' && projectType === 'next') {
    if (!content.includes("'use client'")) {
      content = "'use client';\n\n" + content;
    }
  }

  // Create target directory
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
    console.log(`📁 Created ${targetDir}`);
  }

  // Write file
  const targetPath = path.join(targetDir, `${utility}.ts`);
  fs.writeFileSync(targetPath, content);
  console.log(`✅ Added ${targetPath}`);

  // Show usage example
  const dir = targetDir.replace(process.cwd(), '').replace(/^\//, '').replace(/^\//, '');
  console.log(`\nUsage:`);
  console.log(`  import { ${utility} } from '${dir}/${utility}';`);
}

function extractUtilityFromIndex(content: string, utilityName: string): string | null {
  // Simple extraction - look for the function/export
  const lines = content.split('\n');
  let found = false;
  let result: string[] = [];

  for (const line of lines) {
    if (line.includes(`export function ${utilityName}`) ||
        line.includes(`export const ${utilityName}`)) {
      found = true;
    }

    if (found) {
      result.push(line);

      // Check if we're at the end of the function
      if (line.trim() === '}' && result.length > 1) {
        // Count braces
        const openBraces = result.join('').split('{').length - 1;
        const closeBraces = result.join('').split('}').length - 1;
        if (openBraces === closeBraces) {
          break;
        }
      }
    }
  }

  return result.length > 0 ? result.join('\n') : null;
}
