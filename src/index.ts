import { PRINTER_CONFIG } from './config/printer.config';
import { buildOrderLabelZpl } from './helpers/zpl.helper';
import { sendToPrinter } from './services/printer.service';
import { OrderLabel } from './types/printer.types';

const order: OrderLabel = {
  orderNumber: '162',
  status: 'Aguardando',
  patientName: 'Renata da Silva Martins',
  room: 'Internacao 1 Andar - A 122',
  mealType: 'Acompanhante',
  coverage: 'Nao',
  dietType: 'Dieta Geral',
  payment: 'Pendente',
  items: [
    { category: 'Salada', description: 'Prato teste' },
    { category: 'Sopa', description: 'Prato teste' },
    { category: 'Prato Principal', description: 'Prato teste' },
    { category: 'Acompanhamento', description: 'Caldo de feijao' },
    { category: 'Guarnicao', description: 'Ervilha torta alho e oleo' },
    { category: 'Bebida', description: 'Suco de manga' },
    { category: 'Sobremesa', description: 'Gelatina' },
  ],
  notes: 'teste',
  createdAt: '25/07/2025 - 15:00',
};

const zpl = buildOrderLabelZpl(order, PRINTER_CONFIG);

console.log('ZPL gerado:\n', zpl);

sendToPrinter(zpl, PRINTER_CONFIG)
  .then(() => console.log('✅ Impresso com sucesso'))
  .catch((err: Error) => console.error('❌ Erro:', err.message));
