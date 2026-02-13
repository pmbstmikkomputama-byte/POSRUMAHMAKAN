
import { MenuItem, Category } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Ayam Goreng Dada',
    price: 22000,
    category: Category.MAIN,
    image: 'https://picsum.photos/seed/ayamdada/400/300',
    description: 'Ayam goreng khas Putra Wringin bagian dada yang empuk dan gurih.'
  },
  {
    id: 'm2',
    name: 'Ayam Goreng Paha',
    price: 21000,
    category: Category.MAIN,
    image: 'https://picsum.photos/seed/ayampaha/400/300',
    description: 'Paha ayam goreng bumbu kuning tradisional dengan serundeng.'
  },
  {
    id: 'm3',
    name: 'Ayam Bakar Madu',
    price: 24000,
    category: Category.MAIN,
    image: 'https://picsum.photos/seed/ayambakar/400/300',
    description: 'Ayam bakar dengan olesan madu spesial yang meresap.'
  },
  {
    id: 's1',
    name: 'Tempe & Tahu Goreng',
    price: 8000,
    category: Category.SIDE,
    image: 'https://picsum.photos/seed/tempetahu/400/300',
    description: 'Satu porsi tempe dan tahu goreng bumbu kuning.'
  },
  {
    id: 's2',
    name: 'Ati Ampela Goreng',
    price: 12000,
    category: Category.SIDE,
    image: 'https://picsum.photos/seed/atiampela/400/300',
    description: 'Ati dan ampela ayam goreng bumbu rempah.'
  },
  {
    id: 's3',
    name: 'Sayur Asem',
    price: 10000,
    category: Category.SIDE,
    image: 'https://picsum.photos/seed/sayurasem/400/300',
    description: 'Sayur asem segar khas Betawi dengan kacang tanah.'
  },
  {
    id: 'd1',
    name: 'Es Teh Manis',
    price: 5000,
    category: Category.DRINK,
    image: 'https://picsum.photos/seed/esteh/400/300',
    description: 'Teh melati segar dengan gula asli.'
  },
  {
    id: 'd2',
    name: 'Jeruk Peras (Panas/Es)',
    price: 12000,
    category: Category.DRINK,
    image: 'https://picsum.photos/seed/jeruk/400/300',
    description: 'Jeruk peras murni tanpa pemanis buatan.'
  },
  {
    id: 'p1',
    name: 'Paket Puas 1',
    price: 35000,
    category: Category.PACKAGE,
    image: 'https://picsum.photos/seed/paket1/400/300',
    description: 'Nasi + Ayam Dada + Tempe/Tahu + Es Teh.'
  },
  {
    id: 'p2',
    name: 'Paket Hemat 2',
    price: 32000,
    category: Category.PACKAGE,
    image: 'https://picsum.photos/seed/paket2/400/300',
    description: 'Nasi + Ayam Paha + Sayur Asem + Es Teh.'
  }
];
