import { LabelField, OrderLabel, PrinterConfig } from '../types/printer.types';

const field = ({ x, y, fontHeight, fontWidth, text }: LabelField): string =>
  `^FO${x},${y}^A0N,${fontHeight},${fontWidth}^FD${text}^FS`;

const line = (y: number, x: number, width: number): string =>
  `^FO${x},${y}^GB${width},2,2^FS`;

const wrapText = (text: string, maxChars: number): string[] => {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars) {
      lines.push(current.trim());
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines;
};

export const buildOrderLabelZpl = (
  order: OrderLabel,
  config: PrinterConfig,
): string => {
  const parts: string[] = [];
  const x = config.marginLeft;
  const w = config.contentWidth;
  const charsPerLine = Math.floor(w / 16);

  let y = 50; // ← espaço maior no topo
  const next = (height: number, gap = 10) => {
    const cur = y;
    y += height + gap;
    return cur;
  };

  // Cabeçalho
  parts.push(
    field({
      x,
      y: next(40),
      fontHeight: 40,
      fontWidth: 40,
      text: `Pedido N ${order.orderNumber} - ${order.status}`,
    }),
  );
  parts.push(line(y, 10, config.pageWidth - 20));
  y += 12;

  // Paciente
  parts.push(
    field({
      x,
      y: next(30),
      fontHeight: 30,
      fontWidth: 30,
      text: `Paciente: ${order.patientName}`,
    }),
  );
  parts.push(
    field({
      x,
      y: next(30),
      fontHeight: 30,
      fontWidth: 30,
      text: `Quarto: ${order.room}`,
    }),
  );
  parts.push(line(y, 10, config.pageWidth - 20));
  y += 12;

  // Refeição
  parts.push(
    field({
      x,
      y: next(28),
      fontHeight: 28,
      fontWidth: 28,
      text: `Refeicao: ${order.mealType}`,
    }),
  );
  parts.push(
    field({
      x,
      y: next(28),
      fontHeight: 28,
      fontWidth: 28,
      text: `Cobertura: ${order.coverage}`,
    }),
  );
  parts.push(
    field({
      x,
      y: next(28),
      fontHeight: 28,
      fontWidth: 28,
      text: `Tipo: ${order.dietType}`,
    }),
  );
  parts.push(
    field({
      x,
      y: next(28),
      fontHeight: 28,
      fontWidth: 28,
      text: `Pagamento: ${order.payment}`,
    }),
  );
  parts.push(line(y, 10, config.pageWidth - 20));
  y += 12;

  // Itens
  parts.push(
    field({
      x,
      y: next(28),
      fontHeight: 28,
      fontWidth: 28,
      text: 'Itens solicitados:',
    }),
  );
  for (const item of order.items) {
    const wrapped = wrapText(
      `${item.category}: ${item.description}`,
      charsPerLine,
    );
    for (const wrappedLine of wrapped) {
      parts.push(
        field({
          x: x + 10,
          y: next(26),
          fontHeight: 26,
          fontWidth: 26,
          text: wrappedLine,
        }),
      );
    }
  }
  parts.push(line(y, 10, config.pageWidth - 20));
  y += 12;

  // Observação
  if (order.notes) {
    const obsLines = wrapText(`Obs: ${order.notes}`, charsPerLine);
    for (const obsLine of obsLines) {
      parts.push(
        field({ x, y: next(26), fontHeight: 26, fontWidth: 26, text: obsLine }),
      );
    }
    parts.push(line(y, 10, config.pageWidth - 20));
    y += 12;
  }

  // Data
  parts.push(
    field({
      x,
      y: next(24),
      fontHeight: 24,
      fontWidth: 24,
      text: `Criado em: ${order.createdAt}`,
    }),
  );

  return [
    `^XA`,
    `^MNN`,
    `^PW${config.pageWidth}`,
    `^LL${y + 50}`, // espaço extra no final também
    ...parts,
    `^XZ`,
  ].join('\n');
};
