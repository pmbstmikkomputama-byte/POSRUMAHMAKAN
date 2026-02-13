
export enum Category {
  MAIN = 'Hidangan Utama',
  SIDE = 'Menu Pendamping',
  DRINK = 'Minuman',
  PACKAGE = 'Paket Hemat'
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type OrderType = 'takeaway' | 'dine-in';

export interface Order {
  id: string;
  timestamp: number;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  customerName?: string;
  customerPhone?: string;
  tableNumber?: string;
  orderType: OrderType;
  paymentAmount: number;
  changeAmount: number;
}

export interface AIRecommendation {
  suggestion: string;
  items: string[];
}
