export function generateWhatsAppUrl(
  phone: string,
  message: string
): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

export function getDefaultWhatsAppUrl(): string {
  return generateWhatsAppUrl(
    "6285156196907",
    "Halo Jisoi, saya ingin request free mockup pouch custom logo. Mohon info detail pemesanan."
  );
}

export function getCalculatorWhatsAppUrl(quantity: number): string {
  return generateWhatsAppUrl(
    "6285156196907",
    `Halo Jisoi, saya ingin request free mockup pouch custom logo. Estimasi jumlah order: ${quantity} pcs. Mohon info detail pemesanan.`
  );
}
