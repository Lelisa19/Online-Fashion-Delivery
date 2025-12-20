// src/data/Data.jsx

// 1. NEW ARRIVALS - Used in HomePage and NewArrivals page
export const newArrivals = [
  {
    id: 1,
    name: "Wireless Earbuds Pro",
    category: "electronics",
    price: 129.99,
    discountPrice: 99.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    isNew: true,
    rating: 4.5,
    material: "Plastic + Silicon",
    brand: "SoundMax",
    description: "Premium wireless earbuds with noise cancellation"
  },
  {
    id: 2,
    name: "Summer Floral Dress",
    category: "women",
    price: 59.99,
    discountPrice: 39.99,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
    isNew: true,
    rating: 4.2,
    material: "Cotton",
    brand: "Fashionista",
    description: "Light summer dress with floral pattern"
  },
  {
    id: 3,
    name: "Smart Watch Series 5",
    category: "electronics",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    isNew: true,
    rating: 4.7,
    material: "Aluminum + Glass",
    brand: "TechWear",
    description: "Advanced smartwatch with health monitoring"
  },
  {
    id: 4,
    name: "Leather Jacket",
    category: "men",
    price: 89.99,
    discountPrice: 69.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
    isNew: true,
    rating: 4.3,
    material: "Genuine Leather",
    brand: "UrbanWear",
    description: "Classic leather jacket for men"
  },
  {
    id: 5,
    name: "Ceramic Coffee Mug Set",
    category: "home",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400",
    isNew: true,
    rating: 4.6,
    material: "Ceramic",
    brand: "HomeEssentials",
    description: "Set of 4 ceramic coffee mugs"
  },
  {
    id: 6,
    name: "Vitamin C Serum",
    category: "beauty",
    price: 24.99,
    discountPrice: 19.99,
    image: "https://images.unsplash.com/photo-1556228578-9c360e1d8d34?w=400",
    isNew: true,
    rating: 4.4,
    material: "Vitamin C + Hyaluronic Acid",
    brand: "SkinCare Pro",
    description: "Brightening serum for glowing skin"
  }
];

// 2. FEATURED PRODUCTS - Used in HomePage (Flash Sale section)
export const featuredProducts = [
  {
    id: 7,
    name: "Running Shoes",
    category: "shoes",
    price: 89.99,
    discountPrice: 69.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    isNew: false,
    rating: 4.8,
    material: "Mesh + Rubber",
    brand: "RunFast",
    description: "Lightweight running shoes for athletes"
  },
  {
    id: 8,
    name: "Backpack Laptop",
    category: "accessories",
    price: 49.99,
    discountPrice: 39.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    isNew: false,
    rating: 4.4,
    material: "Nylon",
    brand: "Urban Gear",
    description: "Waterproof laptop backpack"
  },
  {
    id: 9,
    name: "Yoga Mat",
    category: "sports",
    price: 29.99,
    discountPrice: 24.99,
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400",
    isNew: false,
    rating: 4.3,
    material: "Eco-friendly TPE",
    brand: "FitLife",
    description: "Non-slip yoga mat for exercise"
  },
  {
    id: 10,
    name: "Gaming Mouse",
    category: "electronics",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
    isNew: false,
    rating: 4.6,
    material: "Plastic",
    brand: "GamePro",
    description: "RGB gaming mouse with programmable buttons"
  },
  {
    id: 11,
    name: "Formal Shirt",
    category: "men",
    price: 44.99,
    discountPrice: 34.99,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
    isNew: false,
    rating: 4.2,
    material: "Cotton",
    brand: "Classic Wear",
    description: "Formal shirt for office wear"
  },
  {
    id: 12,
    name: "Perfume Set",
    category: "beauty",
    price: 79.99,
    discountPrice: 59.99,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400",
    isNew: false,
    rating: 4.7,
    material: "Essential Oils",
    brand: "Scent Luxury",
    description: "Luxury perfume set of 3 fragrances"
  }
];

// 3. TRENDING PRODUCTS - Used in HomePage
export const trendingProducts = [
  {
    id: 13,
    name: "Bluetooth Speaker",
    category: "electronics",
    price: 89.99,
    discountPrice: 74.99,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400",
    isNew: false,
    rating: 4.5,
    material: "Metal + Fabric",
    brand: "AudioPro",
    description: "Portable Bluetooth speaker with bass boost"
  },
  {
    id: 14,
    name: "Sunglasses",
    category: "accessories",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
    isNew: false,
    rating: 4.3,
    material: "Acetate",
    brand: "SunStyle",
    description: "UV protection sunglasses"
  },
  {
    id: 15,
    name: "Kitchen Knife Set",
    category: "home",
    price: 129.99,
    discountPrice: 99.99,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
    isNew: false,
    rating: 4.8,
    material: "Stainless Steel",
    brand: "ChefPro",
    description: "Professional kitchen knife set"
  },
  {
    id: 16,
    name: "Sports Jersey",
    category: "sports",
    price: 34.99,
    discountPrice: 29.99,
    image: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=400",
    isNew: false,
    rating: 4.4,
    material: "Polyester",
    brand: "TeamPro",
    description: "Breathable sports jersey"
  },
  {
    id: 17,
    name: "Leather Wallet",
    category: "accessories",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400",
    isNew: false,
    rating: 4.6,
    material: "Genuine Leather",
    brand: "LeatherCraft",
    description: "Men's leather wallet with card slots"
  },
  {
    id: 18,
    name: "Facial Cleanser",
    category: "beauty",
    price: 19.99,
    discountPrice: 15.99,
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400",
    isNew: false,
    rating: 4.7,
    material: "Natural Extracts",
    brand: "PureSkin",
    description: "Gentle facial cleanser for all skin types"
  }
];

// 4. ALL CATEGORIES DATA - For Category pages
export const categoryProducts = {
  men: [
    {
      id: 101,
      name: "Men's Casual Shirt",
      price: 34.99,
      material: "Cotton",
      brand: "Urban Classics",
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
      colors: ["Blue", "White", "Gray"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 102,
      name: "Jeans Denim",
      price: 49.99,
      material: "Denim",
      brand: "Levi's",
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
      colors: ["Blue", "Black"],
      sizes: ["30", "32", "34", "36"]
    }
  ],
  
  women: [
    {
      id: 201,
      name: "Women's Summer Dress",
      price: 45.99,
      material: "Polyester",
      brand: "Zara",
      image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
      colors: ["Red", "Yellow", "Pink"],
      sizes: ["XS", "S", "M", "L"]
    },
    {
      id: 202,
      name: "Handbag Leather",
      price: 89.99,
      material: "Leather",
      brand: "H&M",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
      colors: ["Black", "Brown"],
      sizes: ["One Size"]
    }
  ],
  
  electronics: [
    {
      id: 301,
      name: "Smartphone X12",
      price: 799.99,
      material: "Aluminum + Glass",
      brand: "Apple",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
      colors: ["Black", "White", "Blue"],
      specs: ["6.1\" Display", "128GB Storage", "Dual Camera"]
    },
    {
      id: 302,
      name: "Gaming Laptop",
      price: 1299.99,
      material: "Aluminum",
      brand: "Dell",
      image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400",
      colors: ["Black"],
      specs: ["RTX 3060", "16GB RAM", "1TB SSD"]
    }
  ],
  
  home: [
    {
      id: 401,
      name: "Ceramic Dinner Set",
      price: 89.99,
      material: "Ceramic",
      brand: "IKEA",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
      colors: ["White", "Blue"],
      pieces: 32
    },
    {
      id: 402,
      name: "Cotton Bed Sheets",
      price: 39.99,
      material: "100% Cotton",
      brand: "Home Center",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
      colors: ["White", "Beige", "Gray"],
      sizes: ["Single", "Double", "King"]
    }
  ],
  
  beauty: [
    {
      id: 501,
      name: "Vitamin C Serum",
      price: 24.99,
      material: "Vitamin C + Hyaluronic Acid",
      brand: "The Ordinary",
      image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400",
      skinType: ["All Skin Types"],
      volume: "30ml"
    },
    {
      id: 502,
      name: "Matte Lipstick Set",
      price: 19.99,
      material: "Beeswax + Natural Oils",
      brand: "Maybelline",
      image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400",
      colors: ["Red", "Pink", "Nude", "Berry"],
      quantity: 4
    }
  ],
  
  shoes: [
    {
      id: 601,
      name: "Running Shoes",
      price: 89.99,
      material: "Mesh + Rubber",
      brand: "Nike",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      colors: ["Black", "White", "Blue"],
      sizes: ["7", "8", "9", "10", "11"]
    }
  ],
  
  accessories: [
    {
      id: 701,
      name: "Leather Watch",
      price: 149.99,
      material: "Leather + Stainless Steel",
      brand: "TimeMaster",
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400",
      colors: ["Brown", "Black"]
    }
  ],
  
  sports: [
    {
      id: 801,
      name: "Yoga Mat",
      price: 29.99,
      material: "Eco-friendly TPE",
      brand: "FitLife",
      image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400",
      colors: ["Purple", "Blue", "Green"]
    }
  ]
};

// 5. Helper function to get category products
export const getProductsByCategory = (category) => {
  return categoryProducts[category] || [];
};

// 6. ALL PRODUCTS (combined) - Useful for search
export const allProducts = [
  ...newArrivals,
  ...featuredProducts,
  ...trendingProducts
];