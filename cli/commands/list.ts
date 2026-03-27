import { utilityMap } from '../utils/registry.js';

interface ListOptions {
  category?: string;
}

export function listCommand(options: ListOptions): void {
  const categories: Record<string, string[]> = {
    converters: [],
    validators: [],
    formatters: [],
    hooks: [],
    utils: [],
  };

  // Group utilities by category
  for (const [name, info] of Object.entries(utilityMap)) {
    if (categories[info.category]) {
      categories[info.category].push(name);
    }
  }

  // Sort each category
  for (const category of Object.keys(categories)) {
    categories[category].sort();
  }

  // Filter by category if specified
  const categoriesToShow = options.category
    ? { [options.category]: categories[options.category] || [] }
    : categories;

  if (options.category && !categories[options.category]) {
    console.error(`❌ Category "${options.category}" not found.`);
    console.log(`Available categories: ${Object.keys(categories).join(', ')}`);
    process.exit(1);
  }

  console.log('\n📦 Available utilities:\n');

  for (const [category, utilities] of Object.entries(categoriesToShow)) {
    if (utilities.length === 0) continue;

    // Category header with emoji
    const emoji = getCategoryEmoji(category);
    console.log(`${emoji} ${category.toUpperCase()}`);

    for (const utility of utilities) {
      const info = utilityMap[utility];
      console.log(`  • ${utility.padEnd(25)} ${info.description}`);
    }
    console.log('');
  }

  console.log(`\nUse: my-library add <utility>`);
  console.log(`Or:  my-library add <category>/*`);
}

function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    converters: '🔄',
    validators: '✅',
    formatters: '🎨',
    hooks: '⚓',
    utils: '🛠️',
  };
  return emojis[category] || '📦';
}
