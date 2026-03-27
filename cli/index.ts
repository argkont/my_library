import { Command } from 'commander';
import { addCommand } from './commands/add.js';
import { listCommand } from './commands/list.js';
import { searchCommand } from './commands/search.js';

const program = new Command();

program
  .name('my-library')
  .description('CLI para agregar utilidades a tu proyecto')
  .version('0.1.0');

program
  .command('add')
  .description('Agrega una utilidad a tu proyecto')
  .argument('<utility>', 'Nombre de la utilidad (ej: base64, useDebounce) o categoría/*')
  .option('-d, --dir <directory>', 'Directorio destino', 'lib/utils')
  .action(addCommand);

program
  .command('list')
  .description('Lista todas las utilidades disponibles')
  .option('-c, --category <category>', 'Filtrar por categoría')
  .action(listCommand);

program
  .command('search')
  .description('Busca utilidades por nombre o descripción')
  .argument('<term>', 'Término de búsqueda')
  .action(searchCommand);

program.parse();
