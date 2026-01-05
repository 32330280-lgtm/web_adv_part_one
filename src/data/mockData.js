export const categories = [
  { id: 'all', name: 'All' },
  { id: 'burgers', name: 'Burgers' },
  { id: 'pizza', name: 'Pizza' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'desserts', name: 'Desserts' }
];

export const menuItems = [
  {
    id: 1,
    name: "Truffle Mushroom Burger",
    description: "Angus beef, truffle aioli, swiss cheese, arugula, caramelized onions.",
    price: 18.00,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    rating: 4.8
  },
  {
    id: 2,
    name: "Classic Cheeseburger",
    description: "Double patty, american cheese, lettuce, tomato, house sauce.",
    price: 14.50,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    rating: 4.5
  },
  {
    id: 3,
    name: "Spicy Pepperoni Pizza",
    description: "San Marzano tomato sauce, fresh mozzarella, spicy pepperoni, honey glaze.",
    price: 22.00,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
    rating: 4.7
  },
  {
    id: 4,
    name: "Margherita Basil",
    description: "Fresh basil, buffalo mozzarella, olive oil, tomato sauce.",
    price: 19.00,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    rating: 4.9
  },
  {
    id: 5,
    name: "Berry Blast Smoothie",
    description: "Mixed berries, yogurt, honey, chia seeds.",
    price: 8.50,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=800&q=80",
    rating: 4.6
  },
  {
    id: 6,
    name: "Dark Chocolate Lava Cake",
    description: "Warm molten center, vanilla bean ice cream.",
    price: 12.00,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80",
    rating: 4.9
  }
];

export const orders = [
  {
    id: "ORD-7821",
    date: "Oct 24, 2023",
    total: 42.50,
    status: "Delivered",
    items: ["Truffle Mushroom Burger", "Berry Blast Smoothie"]
  },
  {
    id: "ORD-9923",
    date: "Oct 28, 2023",
    total: 22.00,
    status: "Processing",
    items: ["Spicy Pepperoni Pizza"]
  }
];
