const defaults = {
  fos_users: [
    { id:'admin-1', name:'System Admin', email:'admin@foodie.com', password:'admin123', role:'admin' },
    { id:'customer-1', name:'Sample Customer', email:'customer@foodie.com', password:'user123', role:'customer' },
  ],
  fos_foods: [
  // BURGERS
  { id:'f1', name:'Classic Burger', category:'Burgers', price:129, description:'Juicy beef patty, lettuce and house sauce.', emoji:'🍔', available:true },
  { id:'f7', name:'Cheese Burger', category:'Burgers', price:149, description:'Beef patty topped with melted cheddar cheese.', emoji:'🍔', available:true },
  { id:'f8', name:'Bacon Burger', category:'Burgers', price:179, description:'Beef patty with crispy bacon and special sauce.', emoji:'🥓', available:true },
  { id:'f9', name:'Double Patty Burger', category:'Burgers', price:199, description:'Two juicy beef patties with cheese and vegetables.', emoji:'🍔', available:true },

  // PIZZA
  { id:'f2', name:'Cheesy Pizza', category:'Pizza', price:249, description:'Loaded with cheese and tomato sauce.', emoji:'🍕', available:true },
  { id:'f10', name:'Pepperoni Pizza', category:'Pizza', price:299, description:'Classic pizza topped with pepperoni and mozzarella.', emoji:'🍕', available:true },
  { id:'f11', name:'Hawaiian Pizza', category:'Pizza', price:279, description:'Ham, pineapple and melted cheese.', emoji:'🍍', available:true },
  { id:'f12', name:'All Meat Pizza', category:'Pizza', price:329, description:'Loaded with different kinds of meat and cheese.', emoji:'🍕', available:true },

  // MEALS
  { id:'f3', name:'Chicken Meal', category:'Meals', price:159, description:'Crispy chicken with rice and gravy.', emoji:'🍗', available:true },
  { id:'f13', name:'Beef Steak Meal', category:'Meals', price:189, description:'Tender beef steak served with rice.', emoji:'🥩', available:true },
  { id:'f14', name:'Pork BBQ Meal', category:'Meals', price:149, description:'Grilled pork barbecue served with rice.', emoji:'🍖', available:true },
  { id:'f15', name:'Fried Chicken Meal', category:'Meals', price:139, description:'Golden fried chicken with rice and dipping sauce.', emoji:'🍗', available:true },
  { id:'f16', name:'Sisig Rice Meal', category:'Meals', price:169, description:'Sizzling pork sisig served with steamed rice.', emoji:'🍚', available:true },
  { id:'f17', name:'Burger Steak Meal', category:'Meals', price:149, description:'Beef patties with mushroom gravy and rice.', emoji:'🍛', available:true },

  // DRINKS
  { id:'f4', name:'Iced Coffee', category:'Drinks', price:79, description:'Cold and creamy coffee.', emoji:'☕', available:true },
  { id:'f18', name:'Iced Chocolate', category:'Drinks', price:89, description:'Rich chocolate drink served over ice.', emoji:'🥤', available:true },
  { id:'f19', name:'Strawberry Milkshake', category:'Drinks', price:109, description:'Creamy strawberry flavored milkshake.', emoji:'🍓', available:true },
  { id:'f20', name:'Lemon Juice', category:'Drinks', price:59, description:'Refreshing freshly squeezed lemonade.', emoji:'🍋', available:true },
  { id:'f21', name:'Mango Juice', category:'Drinks', price:69, description:'Sweet and refreshing mango juice.', emoji:'🥭', available:true },

  // DESSERTS
  { id:'f5', name:'Pancake Stack', category:'Desserts', price:99, description:'Fluffy pancakes with syrup.', emoji:'🥞', available:true },
  { id:'f22', name:'Chocolate Cake', category:'Desserts', price:119, description:'Moist chocolate cake with creamy frosting.', emoji:'🍰', available:true },
  { id:'f23', name:'Ice Cream', category:'Desserts', price:69, description:'Creamy vanilla ice cream.', emoji:'🍨', available:true },
  { id:'f24', name:'Donut', category:'Desserts', price:49, description:'Soft donut with sweet chocolate glaze.', emoji:'🍩', available:true },

  // SIDES
  { id:'f6', name:'French Fries', category:'Sides', price:69, description:'Golden and crispy fries.', emoji:'🍟', available:true },
  { id:'f25', name:'Onion Rings', category:'Sides', price:79, description:'Crispy battered onion rings.', emoji:'🧅', available:true },
  { id:'f26', name:'Chicken Nuggets', category:'Sides', price:99, description:'Crispy bite-sized chicken nuggets.', emoji:'🍗', available:true },
  { id:'f27', name:'Mozzarella Sticks', category:'Sides', price:109, description:'Fried cheese sticks with a crispy coating.', emoji:'🧀', available:true },

  // PASTA
  { id:'f28', name:'Spaghetti', category:'Pasta', price:129, description:'Filipino-style spaghetti with sweet sauce.', emoji:'🍝', available:true },
  { id:'f29', name:'Carbonara', category:'Pasta', price:149, description:'Creamy pasta with bacon and cheese.', emoji:'🍝', available:true },
  { id:'f30', name:'Baked Macaroni', category:'Pasta', price:139, description:'Baked macaroni with creamy cheese sauce.', emoji:'🧀', available:true }
],

  fos_orders: [],
}
export function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) return JSON.parse(raw)
    if (defaults[key]) { localStorage.setItem(key, JSON.stringify(defaults[key])); return defaults[key] }
    return fallback
  } catch { return fallback }
}
export function writeStore(key, value) { localStorage.setItem(key, JSON.stringify(value)) }

export function seedStore() {
  Object.entries(defaults).forEach(([k, v]) => {
    const saved = localStorage.getItem(k);

    if (!saved) {
      writeStore(k, v);
    } 
    else if (k === 'fos_foods') {
      const existingFoods = JSON.parse(saved);
      const existingIds = new Set(existingFoods.map(food => food.id));

      const newFoods = v.filter(
        food => !existingIds.has(food.id)
      );

      writeStore(k, [...existingFoods, ...newFoods]);
    }
  });
}

