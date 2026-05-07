const items = [
  // Appetizer
  { id: 1, category: "Appetizer", type: "", name: "Samosa", serving: "2 pieces", spice: "", desc: "A popular savory snack made of a crispy, deep-fried pastry filled with spiced potatoes and peas.", img: "Images/samosa.jpg" },
  { id: 2, category: "Appetizer", type: "", name: "Samosa Chaat", serving: "", spice: "", desc: "A flavorful street food made by breaking a samosa and topping it with spicy chickpea curry, yogurt, chutneys, onions, tomatoes and crunchy sev.", img: "" },
  { id: 3, category: "Appetizer", type: "", name: "Aloo Papri Chaat", serving: "", spice: "", desc: "A popular street snack made with crispy wafers, boiled potatoes, chickpeas, yogurt, and sweet & tangy chutneys.", img: "" },
  { id: 4, category: "Appetizer", type: "", name: "Gol Gappay", serving: "8 pieces", spice: "", desc: "Crispy hollow shells filled with spicy, tangy water, chickpeas, potatoes, and chutneys.", img: "" },
  { id: 5, category: "Appetizer", type: "", name: "Lahori Fish", serving: "", spice: "", desc: "", img: "" },
  { id: 6, category: "Appetizer", type: "", name: "Hot & Sour Chicken Soup", serving: "Serves 3-4", spice: "", desc: "", img: "" },

  // Barbeque
  { id: 7, category: "Barbeque", type: "", name: "Chicken Tikka Boti", serving: "", spice: "", desc: "Tandoori style BBQ marinated in special spices. Spicy and flavorful.", img: "" },
  { id: 8, category: "Barbeque", type: "", name: "Malai Boti", serving: "", spice: "", desc: "Cream-based marination for a smooth texture.", img: "" },
  { id: 9, category: "Barbeque", type: "", name: "Chicken Seekh Kabab", serving: "", spice: "", desc: "Minced chicken kababs marinated with fresh spices, juicy and flavorful.", img: "" },
  { id: 10, category: "Barbeque", type: "", name: "Chicken Bihari Boti", serving: "", spice: "", desc: "Boneless chicken cubes marinated and cooked on charcoal for a smoky flavor.", img: "" },
  { id: 11, category: "Barbeque", type: "", name: "Beef Bihari Boti", serving: "", spice: "", desc: "Tender beef cooked in tandoor with traditional Lahori spices.", img: "" },
  { id: 12, category: "Barbeque", type: "", name: "Chicken Tandoori Leg", serving: "", spice: "", desc: "Chicken leg marinated in spiced yogurt and cooked in tandoor.", img: "" },
  { id: 13, category: "Barbeque", type: "", name: "Lamb Kabab", serving: "", spice: "", desc: "Minced lamb kababs marinated with spices and cooked in tandoor.", img: "" },
  { id: 14, category: "Barbeque", type: "", name: "Lamb Chops", serving: "", spice: "", desc: "Tender lamb chops cooked with traditional spices in tandoor.", img: "" },
  { id: 15, category: "Barbeque", type: "", name: "Tandoori Fish", serving: "", spice: "", desc: "Whole fish marinated with yogurt and spices, cooked in tandoor.", img: "" },
  { id: 16, category: "Barbeque", type: "", name: "Mix Grill", serving: "", spice: "", desc: "A mix of Chicken Kabab, Malai Boti, and Chicken Tikka Boti.", img: "" },
  { id: 17, category: "Barbeque", type: "", name: "Beef Chapli Kabab", serving: "", spice: "", desc: "Minced beef kabab mixed with greens, crispy outside and tender inside.", img: "" },

  // Karahi
  { id: 18, category: "Karahi", type: "", name: "Chicken Karahi", serving: "Serves 2-3", spice: "Medium", desc: "Lahori-style curry with tomato base and fresh herbs.", img: "" },
  { id: 19, category: "Karahi", type: "", name: "White Chicken Karahi", serving: "Serves 2-3", spice: "Medium", desc: "Creamy chicken curry with yogurt and roasted spices.", img: "" },
  { id: 20, category: "Karahi", type: "", name: "Peshawari Shinwari Karahi", serving: "Serves 2-3", spice: "Medium", desc: "Peshawari-style chicken with rich tomato curry and spices.", img: "" },
  { id: 21, category: "Karahi", type: "", name: "Goat Karahi", serving: "Serves 2-3", spice: "Medium", desc: "Traditional goat curry with tomato and yogurt base.", img: "" },
  { id: 22, category: "Karahi", type: "", name: "Charsi Goat Karahi", serving: "Serves 2-3", spice: "Medium", desc: "Cooked with black pepper, tomatoes, and green chilies.", img: "" },
  { id: 23, category: "Karahi", type: "", name: "Namkeen Gosht Karahi", serving: "Serves 2-3", spice: "Medium", desc: "Goat cooked in its own juices with simple spices.", img: "" },

  // Rice
  { id: 24, category: "Rice", type: "", name: "Chicken Biryani", serving: "Serves 2-3", spice: "Medium", desc: "Basmati rice cooked with chicken, spices, and herbs.", img: "" },
  { id: 25, category: "Rice", type: "", name: "Goat Pulao", serving: "Serves 2-3", spice: "Low", desc: "Basmati rice cooked with goat and Lahori spices.", img: "" },
  { id: 26, category: "Rice", type: "", name: "Plain Basmati Rice", serving: "Serves 1-2", spice: "None", desc: "", img: "" },

  // Handi
  { id: 27, category: "Handi", type: "", name: "Chicken Makhni Handi", serving: "", spice: "", desc: "Creamy tomato-based chicken curry with butter.", img: "" },
  { id: 28, category: "Handi", type: "", name: "Chicken Qorma", serving: "", spice: "", desc: "Rich chicken curry cooked with yogurt and spices.", img: "" },
  { id: 29, category: "Handi", type: "", name: "Lahori Tawa Qeema", serving: "", spice: "", desc: "Minced chicken cooked with tomatoes and spices on tawa.", img: "" },
  { id: 30, category: "Handi", type: "", name: "Palak Chicken", serving: "", spice: "", desc: "Chicken cooked with spinach and Lahori spices.", img: "" },

  // Vegetarian
  { id: 31, category: "Vegetarian", type: "", name: "Bhindi Masala", serving: "", spice: "", desc: "", img: "" },
  { id: 32, category: "Vegetarian", type: "", name: "Masala Chanay", serving: "", spice: "", desc: "", img: "" },
  { id: 33, category: "Vegetarian", type: "", name: "Lahori Special Daal", serving: "", spice: "", desc: "", img: "" },
  { id: 34, category: "Vegetarian", type: "", name: "Palak Paneer", serving: "", spice: "", desc: "", img: "" },
  { id: 35, category: "Vegetarian", type: "", name: "Paneer Karahi", serving: "", spice: "", desc: "", img: "" },

  // Drinks
  { id: 36, category: "Drinks", type: "", name: "Sweet Lassi", serving: "", spice: "None", desc: "", img: "" },
  { id: 37, category: "Drinks", type: "", name: "Namkeen Lassi", serving: "", spice: "None", desc: "", img: "" },
  { id: 38, category: "Drinks", type: "", name: "Mango Lassi", serving: "", spice: "None", desc: "", img: "" },
  { id: 39, category: "Drinks", type: "", name: "Mint Mojito", serving: "", spice: "None", desc: "", img: "" },
  { id: 40, category: "Drinks", type: "", name: "Mango Mojito", serving: "", spice: "None", desc: "", img: "" },
  { id: 41, category: "Drinks", type: "", name: "Strawberry Mojito", serving: "", spice: "None", desc: "", img: "" },

  // Naan
  { id: 42, category: "Naan", type: "", name: "Plain Naan", serving: "", spice: "", desc: "", img: "" },
  { id: 43, category: "Naan", type: "", name: "Plain Roti", serving: "", spice: "", desc: "", img: "" },
  { id: 44, category: "Naan", type: "", name: "Garlic Naan", serving: "", spice: "", desc: "", img: "" },
  { id: 45, category: "Naan", type: "", name: "Sesame Naan", serving: "", spice: "", desc: "", img: "" },
  { id: 46, category: "Naan", type: "", name: "Chilli Naan", serving: "", spice: "", desc: "", img: "" },
  { id: 47, category: "Naan", type: "", name: "Kalongi Naan", serving: "", spice: "", desc: "", img: "" },
  { id: 48, category: "Naan", type: "", name: "Keema Naan", serving: "", spice: "", desc: "", img: "" },

  // Hot Beverages
  { id: 49, category: "Hot Beverages", type: "", name: "Chai", serving: "", spice: "None", desc: "", img: "" },
  { id: 50, category: "Hot Beverages", type: "", name: "Kashmiri Chai", serving: "", spice: "None", desc: "", img: "" },

  // Delights
  { id: 51, category: "Delights", type: "", name: "Kheer", serving: "", spice: "None", desc: "", img: "" },
  { id: 52, category: "Delights", type: "", name: "Falooda", serving: "", spice: "None", desc: "", img: "" },
  { id: 53, category: "Delights", type: "", name: "Kulfi", serving: "", spice: "None", desc: "", img: "" },
  { id: 54, category: "Delights", type: "", name: "Gulab Jamun with Ice Cream", serving: "", spice: "None", desc: "", img: "" },
  { id: 55, category: "Delights", type: "", name: "Falooda with Kulfi", serving: "", spice: "None", desc: "", img: "" },

  // Kids Menu
  { id: 56, category: "Kids Menu", type: "", name: "Chicken Nuggets with Fries", serving: "", spice: "", desc: "", img: "" },
  { id: 57, category: "Kids Menu", type: "", name: "Regular Fries", serving: "", spice: "", desc: "", img: "" },
  { id: 58, category: "Kids Menu", type: "", name: "Masala Fries", serving: "", spice: "", desc: "", img: "" }
];