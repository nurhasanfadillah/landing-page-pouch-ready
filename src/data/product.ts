export const PRODUCT = {
  name: "Pouch Custom Logo",
  material: "Dinir 300 / D300",
  dimensions: "22 x 12,5 x 6,5 cm",
  compartments: "Ruang utama",
  frontPocket: "Kantong depan dengan resleting",
  readyColor: "Hitam",
  minOrderOtherColor: 30,
  design: "Full color custom logo",
} as const;

export const PRICING = {
  under10: {
    label: "Order di bawah 10 pcs",
    pricePerItem: 25000,
    description: "Cocok untuk sample, personal, atau order kecil",
  },
  min10: {
    label: "Order minimal 10 pcs",
    pricePerItem: 20000,
    description: "Cocok untuk event, komunitas, reseller, atau kebutuhan promosi",
  },
} as const;

export const WHATSAPP = {
  number: "6285156196907",
  defaultMessage:
    "Halo Jisoi, saya ingin request free mockup pouch custom logo. Mohon info detail pemesanan.",
} as const;

export const COMPANY = {
  name: "Jisoi Official Store",
  legalName: "PT. Redone Berkah Mandiri Utama",
  website: "https://www.jisoi.net",
  email: "info@jisoi.net",
  whatsapp: "6285156196907",
  address:
    "Jl. Raya Cileungsi-Jonggol Km. 10, Cipeucang, Cileungsi, Bogor, Jawa Barat 16820",
} as const;
