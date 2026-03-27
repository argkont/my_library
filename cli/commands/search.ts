import { utilityMap } from '../utils/registry.js';

export function searchCommand(term: string): void {
  const searchTerm = term.toLowerCase();
  const results: Array<{ name: string; category: string; description: string }> = [];

  for (const [name, info] of Object.entries(utilityMap)) {
    if (
      name.toLowerCase().includes(searchTerm) ||
      info.description.toLowerCase().includes(searchTerm) ||
      info.category.toLowerCase().includes(searchTerm)
    ) {
      results.push({ name, ...info });
    }
  }

  if (results.length === 0) {
    console.log(`\n❌ No utilities found matching "${term}"`);
    console.log(`\nTry: my-library list`);
    return;
  }

  console.log(`\n🔍 Found ${results.length} result(s) for "${term}":\n`);

  // Group by category
  const byCategory: Record<string, typeof results> = {};
  for (const result of results) {
    if (!byCategory[result.category]) {
      byCategory[result.category] = [];
    }
    byCategory[result.category].push(result);
  }

  for (const [category, items] of Object.entries(byCategory)) {
    console.log(`${getCategoryEmoji(category)} ${category.toUpperCase()}`);
    for (const item of items) {
      console.log(`  • ${item.name.padEnd(25)} ${item.description}`);
    }
    console.log('');
  }

  console.log(`Use: my-library add <utility>`);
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
