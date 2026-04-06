import { findByIds, OutEndpoint } from 'usb';
import { PrinterConfig } from '../types/printer.types';

export async function sendToPrinter(zpl: string, config: PrinterConfig): Promise<void> {
  const device = findByIds(config.vendorId, config.productId);
  if (!device) throw new Error('Impressora Zebra não encontrada via USB.');

  device.open();

  const iface = device.interfaces?.[0];
  if (!iface) throw new Error('Nenhuma interface USB encontrada.');

  try {
    if (iface.isKernelDriverActive()) iface.detachKernelDriver();
  } catch {
    // Ignorado no Windows
  }

  iface.claim();

  const endpoint = iface.endpoints.find((e) => e.direction === 'out') as OutEndpoint | undefined;
  if (!endpoint) throw new Error('Endpoint OUT não encontrado.');

  return new Promise((resolve, reject) => {
    endpoint.transfer(Buffer.from(zpl, 'ascii'), (err) => {
      iface.release(true, () => device.close());
      if (err) return reject(err);
      resolve();
    });
  });
}
