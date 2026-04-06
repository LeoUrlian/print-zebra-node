import { LabelField, MealLabel, PrinterConfig } from '../types/printer.types';

const field = ({ x, y, fontHeight, fontWidth, text }: LabelField): string =>
  `^FO${x},${y}^A0N,${fontHeight},${fontWidth}^FD${text}^FS`;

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

export const buildMealLabelZpl = (
  label: MealLabel,
  config: PrinterConfig,
): string => {
  const mealLines = wrapText(`Refeicao: ${label.meal}`, 28);

  let y = 20;
  const next = (height: number) => {
    const cur = y;
    y += height + 20;
    return cur;
  };

  const fields: LabelField[] = [
    {
      x: 10,
      y: next(40),
      fontHeight: 40,
      fontWidth: 40,
      text: `Bandeja: ${label.tray}`,
    },
    {
      x: 10,
      y: next(35),
      fontHeight: 35,
      fontWidth: 35,
      text: `Paciente: ${label.patient}`,
    },
    ...mealLines.map((line) => ({
      x: 10,
      y: next(35),
      fontHeight: 35,
      fontWidth: 35,
      text: line,
    })),
    {
      x: 10,
      y: next(30),
      fontHeight: 30,
      fontWidth: 30,
      text: `Obs: ${label.notes ?? 'N/A'}`,
    },
    {
      x: 10,
      y: next(30),
      fontHeight: 30,
      fontWidth: 30,
      text: `Horario: ${label.time}`,
    },
  ];

  return [
    `^XA`,
    `^PW${config.pageWidth}`,
    `^LL${config.pageLength}`,
    ...fields.map(field),
    `^XZ`,
  ].join('\n');
};
