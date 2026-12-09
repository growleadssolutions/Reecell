// Public catalog allowlist. Never add internal prices or raw spreadsheet rows here.
// Sources: Downloads/Pasta Gabriel.xlsx and produtos_2026-12-07-16-36-21.xls (read 2026-12-08).
export interface Product {
  code: string;
  category: 'phone' | 'tablet' | 'accessory';
  brand: string;
  model: string;
  storage?: string;
  condition?: 'Novo' | 'Seminovo (usado)';
  variant?: string;
  clarification?: string;
  image?: { src: string; alt: string };
}
export const products: Product[] = [
  { code: '03839', category: 'phone', brand: 'Motorola', model: 'Moto E7', storage: '32 GB', condition: 'Seminovo (usado)', image: { src: '/images/products/03839.webp', alt: 'Imagem ilustrativa de Moto E7' } },
  { code: '09281', category: 'phone', brand: 'Xiaomi', model: 'Redmi 15C', variant: 'LTE · versão global', condition: 'Novo', clarification: 'Armazenamento e memória a confirmar pelo WhatsApp.', image: { src: '/images/products/09281.webp', alt: 'Imagem ilustrativa de Redmi 15C' } },
  { code: '09695', category: 'phone', brand: 'Motorola', model: 'Moto G15', storage: '256 GB', variant: '4 GB RAM', condition: 'Novo', image: { src: '/images/products/09695.webp', alt: 'Imagem ilustrativa de Moto G15' } },
  { code: '09731', category: 'phone', brand: 'Xiaomi', model: 'Redmi Note 15', storage: '256 GB', variant: '5G · 8 GB RAM · versão global', condition: 'Novo', image: { src: '/images/products/09731.webp', alt: 'Imagem ilustrativa de Redmi Note 15' } },
  { code: '10413', category: 'phone', brand: 'Xiaomi', model: 'Poco X8 Pro', storage: '256 GB', variant: '5G · 8 GB RAM · versão global', condition: 'Novo', image: { src: '/images/products/10413.webp', alt: 'Imagem ilustrativa de Poco X8 Pro' } },
  { code: '11170', category: 'phone', brand: 'Samsung', model: 'Galaxy A07', storage: '128 GB', variant: '4 GB RAM + 4 GB RAM Plus', condition: 'Novo', image: { src: '/images/products/11170.webp', alt: 'Imagem ilustrativa de Galaxy A07' } },
  { code: '11207', category: 'phone', brand: 'Samsung', model: 'Galaxy A17', variant: 'NFC', condition: 'Novo', clarification: 'Armazenamento, memória e conectividade a confirmar pelo WhatsApp.', image: { src: '/images/products/11207.webp', alt: 'Imagem ilustrativa de Galaxy A17' } },
  { code: '11208', category: 'phone', brand: 'Samsung', model: 'Galaxy A27', variant: '5G · NFC', condition: 'Novo', clarification: 'Armazenamento e memória a confirmar pelo WhatsApp.', image: { src: '/images/products/11208.webp', alt: 'Imagem ilustrativa de Galaxy A27' } },
  { code: '11223', category: 'phone', brand: 'Samsung', model: 'Galaxy A07', storage: '128 GB', variant: '4 GB RAM + 4 GB RAM Plus', condition: 'Novo', image: { src: '/images/products/11170.webp', alt: 'Imagem ilustrativa de Galaxy A07' } },
  { code: '11225', category: 'phone', brand: 'Motorola', model: 'Moto G06', storage: '64 GB', variant: '4 GB RAM + 4 GB RAM Plus', condition: 'Novo', image: { src: '/images/products/11225.webp', alt: 'Imagem ilustrativa de Moto G06' } },
  { code: '11226', category: 'phone', brand: 'Motorola', model: 'Moto G06', storage: '128 GB', variant: '4 GB RAM + 4 GB RAM Plus', condition: 'Novo', image: { src: '/images/products/11225.webp', alt: 'Imagem ilustrativa de Moto G06' } },
  { code: '11521', category: 'phone', brand: 'Infinix', model: 'Hot 30i', storage: '128 GB', variant: '8 GB RAM + 8 GB RAM Plus', condition: 'Seminovo (usado)', image: { src: '/images/products/11521.webp', alt: 'Imagem ilustrativa de Hot 30i' } },
  { code: '11536', category: 'phone', brand: 'Samsung', model: 'Galaxy A17', variant: 'NFC', condition: 'Novo', clarification: 'Armazenamento, memória e conectividade a confirmar pelo WhatsApp.', image: { src: '/images/products/11207.webp', alt: 'Imagem ilustrativa de Galaxy A17' } },
  { code: '11537', category: 'phone', brand: 'Samsung', model: 'Galaxy A17', variant: 'NFC', condition: 'Novo', clarification: 'Armazenamento, memória e conectividade a confirmar pelo WhatsApp.', image: { src: '/images/products/11207.webp', alt: 'Imagem ilustrativa de Galaxy A17' } },
  { code: '11538', category: 'phone', brand: 'Motorola', model: 'Moto G06', storage: '256 GB', variant: '4 GB RAM + 4 GB RAM Plus', condition: 'Novo', image: { src: '/images/products/11225.webp', alt: 'Imagem ilustrativa de Moto G06' } },
  { code: '11539', category: 'phone', brand: 'Motorola', model: 'Moto G67', storage: '128 GB', variant: '5G · 4 GB RAM + 4 GB RAM Plus', condition: 'Novo', image: { src: '/images/products/11539.webp', alt: 'Imagem ilustrativa de Moto G67' } },
  { code: '09698', category: 'tablet', brand: 'Samsung', model: 'Galaxy Tab A9', storage: '64 GB', variant: 'Tela 8,7″ · 4 GB RAM', condition: 'Novo', image: { src: '/images/products/09698.webp', alt: 'Imagem ilustrativa de Galaxy Tab A9' } },
  { code: '09699', category: 'tablet', brand: 'Xiaomi', model: 'Redmi Pad 2', storage: '256 GB', variant: 'Wi-Fi · tela 11″ · 8 GB RAM', condition: 'Novo', image: { src: '/images/products/09699.webp', alt: 'Imagem ilustrativa de Redmi Pad 2' } },
  { code: 'NB414', category: 'tablet', brand: 'Multilaser', model: 'Multi Minnie NB414', storage: '64 GB', variant: 'Wi-Fi · tela 7″ · 4 GB RAM · com case', clarification: 'Consulte a condição pelo WhatsApp.', image: { src: '/images/products/nb414.webp', alt: 'Imagem ilustrativa de Multi Minnie NB414' } },
  { code: 'NB412', category: 'tablet', brand: 'Multilaser', model: 'Multi Kid NB412', storage: '64 GB', variant: 'Wi-Fi · tela 7″ · 4 GB RAM · com case', clarification: 'Consulte a condição pelo WhatsApp.', image: { src: '/images/products/nb412.webp', alt: 'Imagem ilustrativa de Multi Kid NB412' } },
  { code: '11534', category: 'accessory', brand: 'Samsung', model: 'Carregador de parede e cabo USB-C', variant: '15 W · bivolt · 1 saída USB-C', image: { src: '/images/products/11534.webp', alt: 'Imagem ilustrativa de Carregador de parede e cabo USB-C' } },
  { code: '11535', category: 'accessory', brand: 'Samsung', model: 'Carregador de parede e cabo USB-C', variant: '45 W · bivolt · 1 saída USB-C', image: { src: '/images/products/11535.webp', alt: 'Imagem ilustrativa de Carregador de parede e cabo USB-C' } },
  { code: '03145', category: 'accessory', brand: 'Apple', model: 'Carregador de parede USB-C', variant: '20 W · bivolt · 1 saída USB-C', image: { src: '/images/products/03145.webp', alt: 'Imagem ilustrativa de Carregador de parede USB-C' } },
  { code: '01889', category: 'accessory', brand: 'Apple', model: 'EarPods com fio', variant: 'Conexão Lightning', image: { src: '/images/products/01889.webp', alt: 'Imagem ilustrativa de EarPods com fio' } },
  { code: '05755', category: 'accessory', brand: 'Apple', model: 'Cabo USB-C para USB-C', variant: '60 W · 1 m', image: { src: '/images/products/05755.webp', alt: 'Imagem ilustrativa de Cabo USB-C para USB-C' } },
  { code: 'CB168', category: 'accessory', brand: 'Multilaser', model: 'Carregador de tomada CB168', variant: 'USB-C · 20 W · bivolt', image: { src: '/images/products/cb168.webp', alt: 'Imagem ilustrativa de Carregador de tomada CB168' } },
  { code: 'WI452', category: 'accessory', brand: 'Multilaser', model: 'Cabo USB-C para USB-C WI452', variant: '1,2 m', image: { src: '/images/products/wi452.webp', alt: 'Imagem ilustrativa de Cabo USB-C para USB-C WI452' } },
  { code: 'WI443', category: 'accessory', brand: 'Multilaser', model: 'Cabo tipo C para USB blindado WI443', variant: '2 A · 1,2 m', image: { src: '/images/products/wi443.webp', alt: 'Imagem ilustrativa de Cabo tipo C para USB blindado WI443' } },
  { code: 'WI444', category: 'accessory', brand: 'Multilaser', model: 'Cabo Lightning para USB WI444', variant: '2 A · 1,2 m', image: { src: '/images/products/wi444.webp', alt: 'Imagem ilustrativa de Cabo Lightning para USB WI444' } },
  { code: '10460', category: 'accessory', brand: 'Kaidi', model: 'Carregador KD-671CC com cabo tipo CC', variant: '35 W · 1 saída USB-C e 1 saída USB', image: { src: '/images/products/10460.webp', alt: 'Imagem ilustrativa de Carregador KD-671CC com cabo tipo CC' } },
  { code: '10863', category: 'accessory', brand: 'JBL', model: 'Caixa de som GO5', image: { src: '/images/products/10863.webp', alt: 'Imagem ilustrativa de Caixa de som GO5' } },
  { code: '11171', category: 'accessory', brand: 'JBL', model: 'Headphone Tune 530BT', variant: 'Pure Bass · Bluetooth 6.0', image: { src: '/images/products/11171.webp', alt: 'Imagem ilustrativa de Headphone Tune 530BT' } },
  { code: '11232', category: 'accessory', brand: 'HP', model: 'Headset gamer DHE-8001', variant: 'Conexão P2', image: { src: '/images/products/11232.webp', alt: 'Imagem ilustrativa de Headset gamer DHE-8001' } },
];

export function productDescription(product: Product) {
  return [product.brand, product.model, product.storage, product.variant, product.condition].filter(Boolean).join(' · ') + ` (código ${product.code})`;
}
export const productMessage = (product: Product) => `Olá! Vi o ${productDescription(product)} no site da Reecell. Qual é o preço, a disponibilidade e o valor em até 10x no cartão?`;
export const purchaseMessage = 'Olá! Vi os aparelhos no site da Reecell. Qual é o preço, a disponibilidade e o valor em até 10x no cartão?';
