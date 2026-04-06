import { PrinterConfig } from '../types/printer.types';

export const PRINTER_CONFIG: PrinterConfig = {
  vendorId: 0x0a5f,
  productId: 0x0164,
  pageWidth: 874,
  pageLength: 1032,
  marginLeft: 140,
  contentWidth: 724, // 874 - 140 - 10
};
