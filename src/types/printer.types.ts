export interface PrinterConfig {
  vendorId: number;
  productId: number;
  pageWidth: number;
  pageLength: number;
  marginLeft: number;
  contentWidth: number;
}

export interface LabelField {
  x: number;
  y: number;
  fontHeight: number;
  fontWidth: number;
  text: string;
}

export interface OrderItem {
  category: string;
  description: string;
}

export interface OrderLabel {
  orderNumber: string;
  status: string;
  patientName: string;
  room: string;
  mealType: string;
  coverage: string;
  dietType: string;
  payment: string;
  items: OrderItem[];
  notes?: string;
  createdAt: string;
}
