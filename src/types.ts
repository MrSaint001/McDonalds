export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "burgers" | "fries" | "drinks" | "desserts" | "breakfast";
  image: string;
  calories?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: number;
  items: CartItem[];
  total: number;
  status: string;
  created_at: string;
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  hours: string;
  lat: number;
  lng: number;
  services: string[];
}
