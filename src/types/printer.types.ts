export interface PrinterConfig {
  vendorId: number;
  productId: number;
  pageWidth: number;
  pageLength: number;
}

export interface LabelField {
  x: number;
  y: number;
  fontHeight: number;
  fontWidth: number;
  text: string;
}

export interface MealLabel {
  tray: string;
  patient: string;
  meal: string;
  notes?: string;
  time: string;
}
