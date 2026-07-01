// data/products.ts
import { Product } from '@/lib/types';

export const products: Product[] = [
  {
    id: 1,
    name: 'ProWatch SE',
    price: 199,
    oldPrice: 249,
    category: ['all', 'budget', 'deals'],
    emoji: '⌚',
    image: '/images/watch-1.avif',
    description: 'Bản tiêu chuẩn, đầy đủ tính năng theo dõi sức khoẻ cơ bản',
  },
  {
    id: 2,
    name: 'ProWatch Series 9',
    price: 399,
    oldPrice: 449,
    category: ['all', 'ai', 'fitness'],
    emoji: '🤖',
    image: '/images/watch-2.avif',
    description: 'AI on-device, pin 14 ngày, màn hình AMOLED luôn bật',
  },
  {
    id: 3,
    name: 'ProWatch Ultra',
    price: 599,
    oldPrice: 699,
    category: ['all', 'premium', 'fitness'],
    emoji: '💪',
    image: '/images/watch-3.avif',
    description: 'Khung Titanium, GPS hai băng tần, chuyên cho thể thao mạo hiểm',
  },
  {
    id: 4,
    name: 'ProWatch Elite Gold',
    price: 999,
    oldPrice: 1199,
    category: ['all', 'premium'],
    emoji: '👑',
    image: '/images/watch-4.avif',
    description: 'Phiên bản giới hạn, mạ vàng 18K, hộp đựng da cao cấp',
  },
];
