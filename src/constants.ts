import { MenuItem, Restaurant } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "b1",
    name: "Golden Double Burger",
    description: "Two 100% beef patties with cheese, onions, pickles, and our secret sauce on a toasted sesame seed bun.",
    price: 5.99,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    calories: 550
  },
  {
    id: "b2",
    name: "Classic Cheeseburger",
    description: "A juicy beef patty topped with melted cheese, pickles, onions, mustard, and ketchup.",
    price: 2.49,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=800",
    calories: 300
  },
  {
    id: "f1",
    name: "Famous Golden Fries",
    description: "World-famous fries, crispy on the outside and fluffy on the inside.",
    price: 2.99,
    category: "fries",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800",
    calories: 320
  },
  {
    id: "d1",
    name: "Iced Cola",
    description: "Refreshing classic cola served over ice.",
    price: 1.99,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800",
    calories: 150
  },
  {
    id: "s1",
    name: "Vanilla Swirl Cone",
    description: "Creamy vanilla soft serve in a crispy wafer cone.",
    price: 1.49,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800",
    calories: 200
  },
  {
    id: "br1",
    name: "Egg & Cheese Muffin",
    description: "A fresh egg and melted cheese on a toasted English muffin.",
    price: 3.49,
    category: "breakfast",
    image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&q=80&w=800",
    calories: 310
  }
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: "r1",
    name: "GoldenBites Downtown",
    address: "123 Main St, Metropolis",
    hours: "24 Hours",
    lat: 40.7128,
    lng: -74.0060,
    services: ["Drive-Thru", "McDelivery", "Indoor Seating"]
  },
  {
    id: "r2",
    name: "GoldenBites Westside",
    address: "456 West Ave, Metropolis",
    hours: "6:00 AM - 11:00 PM",
    lat: 40.7282,
    lng: -73.7949,
    services: ["Drive-Thru", "Indoor Seating"]
  }
];
