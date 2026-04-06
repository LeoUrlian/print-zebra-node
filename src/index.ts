import { PRINTER_CONFIG } from './config/printer.config';
import { buildMealLabelZpl } from './helpers/zpl.helper';
import { sendToPrinter } from './services/printer.service';
import { MealLabel } from './types/printer.types';

const label: MealLabel = {
  tray: '204-A',
  patient: 'Joao Silva',
  meal: 'Arroz, feijao, bife e salada',
  notes: 'Sem sal',
  time: '12:00',
};

const zpl = buildMealLabelZpl(label, PRINTER_CONFIG);

console.log('ZPL gerado:\n', zpl);

sendToPrinter(zpl, PRINTER_CONFIG)
  .then(() => console.log('✅ Impresso com sucesso'))
  .catch((err: Error) => console.error('❌ Erro:', err.message));
