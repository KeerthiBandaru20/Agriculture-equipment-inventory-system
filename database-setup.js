// Comprehensive Database Setup for Agri Inventory System
// Run this script to set up the complete database with all collections and sample data

const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/agri-inventory';

const collections = {
  users: [
    {
      _id: 'user_admin_001',
      name: 'Admin User',
      email: 'admin@agri.com',
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: admin123
      role: 'admin',
      createdAt: new Date()
    },
    {
      _id: 'user_manager_001',
      name: 'Manager User',
      email: 'manager@agri.com',
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: manager123
      role: 'manager',
      createdAt: new Date()
    },
    {
      _id: 'user_customer_001',
      name: 'Customer User',
      email: 'customer@agri.com',
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: customer123
      role: 'customer',
      createdAt: new Date()
    }
  ],
  
  equipments: [
    // Seeds
    {
      _id: 'equipment_seed_001',
      name: 'Hybrid Maize Seeds - Pioneer 3396',
      description: 'High yielding hybrid maize seeds with excellent disease resistance and drought tolerance. Perfect for all soil types.',
      category: 'seeds',
      subcategory: 'cereals',
      price: 450,
      originalPrice: 500,
      quantity: 150,
      rating: 4.5,
      reviewCount: 23,
      brand: 'Pioneer',
      model: '3396',
      size: '1kg',
      weight: '1.2kg',
      features: ['Drought resistant', 'High yield', 'Disease resistant', 'All soil types'],
      tags: ['hybrid', 'maize', 'high-yield', 'drought-resistant'],
      discount: 10,
      isFeatured: true,
      isNew: false,
      status: 'available',
      specifications: {
        'Germination Rate': '95%',
        'Maturity Days': '110-120',
        'Yield Potential': '8-10 tons/hectare',
        'Plant Height': '180-200cm'
      },
      images: ['/images/maize-seeds-1.jpg', '/images/maize-seeds-2.jpg'],
      mainImage: '/images/maize-seeds-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_seed_002',
      name: 'Basmati Rice Seeds - Pusa Basmati 1121',
      description: 'Premium basmati rice seeds known for their aromatic grains and excellent cooking quality.',
      category: 'seeds',
      subcategory: 'rice',
      price: 320,
      quantity: 200,
      rating: 4.3,
      reviewCount: 18,
      brand: 'IARI',
      size: '1kg',
      features: ['Aromatic', 'Long grain', 'Premium quality', 'High market value'],
      tags: ['basmati', 'rice', 'aromatic', 'premium'],
      isNew: true,
      status: 'available',
      images: ['frontend\public\products\basmati.jpg'],
      mainImage: 'frontend\public\products\basmati.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_seed_003',
      name: 'Tomato Seeds - Hybrid F1',
      description: 'High yielding tomato hybrid seeds with excellent fruit quality and disease resistance.',
      category: 'seeds',
      subcategory: 'vegetables',
      price: 180,
      quantity: 300,
      rating: 4.2,
      reviewCount: 31,
      brand: 'Syngenta',
      size: '500g',
      features: ['High yield', 'Disease resistant', 'Uniform fruit size', 'Long shelf life'],
      tags: ['tomato', 'hybrid', 'vegetable', 'high-yield'],
      status: 'available',
      images: ['/images/tomato-seeds-1.jpg'],
      mainImage: '/images/tomato-seeds-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_seed_004',
      name: 'Wheat Seeds - HD 3086',
      description: 'High yielding wheat variety suitable for irrigated conditions with excellent grain quality.',
      category: 'seeds',
      subcategory: 'cereals',
      price: 280,
      quantity: 180,
      rating: 4.4,
      reviewCount: 15,
      brand: 'IARI',
      size: '1kg',
      features: ['High yield', 'Irrigated conditions', 'Good grain quality', 'Rust resistant'],
      tags: ['wheat', 'cereal', 'high-yield', 'rust-resistant'],
      status: 'available',
      images: ['/images/wheat-seeds-1.jpg'],
      mainImage: '/images/wheat-seeds-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },

    // Fertilizers
    {
      _id: 'equipment_fertilizer_001',
      name: 'NPK Fertilizer 19:19:19',
      description: 'Balanced NPK fertilizer suitable for all crops. Provides essential nutrients for healthy plant growth.',
      category: 'fertilizers',
      subcategory: 'npk',
      price: 850,
      quantity: 100,
      rating: 4.1,
      reviewCount: 42,
      brand: 'IFFCO',
      size: '50kg',
      weight: '50kg',
      features: ['Balanced nutrients', 'All crops', 'Water soluble', 'Easy application'],
      tags: ['npk', 'fertilizer', 'balanced', 'all-crops'],
      isFeatured: true,
      status: 'available',
      images: ['/images/npk-fertilizer-1.jpg'],
      mainImage: '/images/npk-fertilizer-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_fertilizer_002',
      name: 'Urea Fertilizer 46-0-0',
      description: 'High nitrogen content urea fertilizer for promoting vegetative growth in all crops.',
      category: 'fertilizers',
      subcategory: 'nitrogen',
      price: 1200,
      quantity: 80,
      rating: 4.0,
      reviewCount: 28,
      brand: 'IFFCO',
      size: '50kg',
      features: ['High nitrogen', 'Vegetative growth', 'All crops', 'Cost effective'],
      tags: ['urea', 'nitrogen', 'fertilizer', 'vegetative-growth'],
      status: 'available',
      images: ['/images/urea-fertilizer-1.jpg'],
      mainImage: '/images/urea-fertilizer-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_fertilizer_003',
      name: 'DAP Fertilizer 18:46:0',
      description: 'Diammonium phosphate fertilizer with high phosphorus content for root development and flowering.',
      category: 'fertilizers',
      subcategory: 'phosphorus',
      price: 1100,
      quantity: 75,
      rating: 4.2,
      reviewCount: 35,
      brand: 'IFFCO',
      size: '50kg',
      features: ['High phosphorus', 'Root development', 'Flowering', 'Seed formation'],
      tags: ['dap', 'phosphorus', 'fertilizer', 'root-development'],
      status: 'available',
      images: ['/images/dap-fertilizer-1.jpg'],
      mainImage: '/images/dap-fertilizer-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_fertilizer_004',
      name: 'Organic Compost - Vermicompost',
      description: 'Premium organic vermicompost made from cow dung and organic waste. Improves soil fertility naturally.',
      category: 'fertilizers',
      subcategory: 'organic',
      price: 350,
      quantity: 120,
      rating: 4.6,
      reviewCount: 56,
      brand: 'Organic Plus',
      size: '25kg',
      features: ['100% organic', 'Improves soil fertility', 'Eco-friendly', 'Long lasting'],
      tags: ['organic', 'vermicompost', 'soil-fertility', 'eco-friendly'],
      isNew: true,
      status: 'available',
      images: ['/images/vermicompost-1.jpg'],
      mainImage: '/images/vermicompost-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },

    // Tractors
    {
      _id: 'equipment_tractor_001',
      name: 'Mahindra 575 DI Tractor',
      description: 'Powerful 45 HP tractor with excellent fuel efficiency and low maintenance. Perfect for all farming operations.',
      category: 'tractors',
      subcategory: 'utility',
      price: 450000,
      originalPrice: 480000,
      quantity: 8,
      rating: 4.7,
      reviewCount: 12,
      brand: 'Mahindra',
      model: '575 DI',
      size: '45 HP',
      weight: '1800kg',
      features: ['45 HP engine', 'Fuel efficient', 'Low maintenance', 'All operations'],
      tags: ['tractor', 'mahindra', '45hp', 'utility'],
      discount: 6,
      isFeatured: true,
      status: 'available',
      specifications: {
        'Engine Power': '45 HP',
        'Fuel Tank': '50 liters',
        'Transmission': '8F+2R',
        'Hydraulic Lift': '1500kg'
      },
      images: ['/images/mahindra-tractor-1.jpg', '/images/mahindra-tractor-2.jpg'],
      mainImage: '/images/mahindra-tractor-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_tractor_002',
      name: 'John Deere 5050D Tractor',
      description: 'Reliable 50 HP tractor with advanced technology and superior performance for commercial farming.',
      category: 'tractors',
      subcategory: 'commercial',
      price: 650000,
      quantity: 5,
      rating: 4.8,
      reviewCount: 8,
      brand: 'John Deere',
      model: '5050D',
      size: '50 HP',
      weight: '2100kg',
      features: ['50 HP engine', 'Advanced technology', 'Superior performance', 'Commercial grade'],
      tags: ['tractor', 'john-deere', '50hp', 'commercial'],
      status: 'available',
      images: ['/images/john-deere-tractor-1.jpg'],
      mainImage: '/images/john-deere-tractor-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_tractor_003',
      name: 'Sonalika DI 35 Tractor',
      description: 'Compact 35 HP tractor perfect for small to medium farms. Excellent maneuverability and fuel efficiency.',
      category: 'tractors',
      subcategory: 'compact',
      price: 320000,
      quantity: 12,
      rating: 4.3,
      reviewCount: 25,
      brand: 'Sonalika',
      model: 'DI 35',
      size: '35 HP',
      weight: '1400kg',
      features: ['35 HP engine', 'Compact design', 'Maneuverable', 'Fuel efficient'],
      tags: ['tractor', 'sonalika', '35hp', 'compact'],
      status: 'available',
      images: ['/images/sonalika-tractor-1.jpg'],
      mainImage: '/images/sonalika-tractor-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },

    // Harvesters
    {
      _id: 'equipment_harvester_001',
      name: 'Combine Harvester - New Holland CR7.90',
      description: 'Advanced combine harvester for efficient harvesting of wheat, rice, and other crops. High capacity and precision.',
      category: 'harvesters',
      subcategory: 'combine',
      price: 1800000,
      quantity: 3,
      rating: 4.9,
      reviewCount: 5,
      brand: 'New Holland',
      model: 'CR7.90',
      size: '7.9m cutting width',
      weight: '8500kg',
      features: ['7.9m cutting width', 'High capacity', 'Precision harvesting', 'Multi-crop'],
      tags: ['harvester', 'combine', 'new-holland', 'multi-crop'],
      isFeatured: true,
      status: 'available',
      images: ['/images/combine-harvester-1.jpg'],
      mainImage: '/images/combine-harvester-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_harvester_002',
      name: 'Potato Harvester - 2 Row',
      description: 'Efficient 2-row potato harvester for commercial potato farming. Gentle handling and high productivity.',
      category: 'harvesters',
      subcategory: 'specialized',
      price: 450000,
      quantity: 6,
      rating: 4.4,
      reviewCount: 18,
      brand: 'AgriTech',
      model: 'PH-2R',
      size: '2 row',
      weight: '1200kg',
      features: ['2-row operation', 'Gentle handling', 'High productivity', 'Easy operation'],
      tags: ['harvester', 'potato', '2-row', 'specialized'],
      status: 'available',
      images: ['/images/potato-harvester-1.jpg'],
      mainImage: '/images/potato-harvester-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },

    // Agricultural Tools
    {
      _id: 'equipment_tool_001',
      name: 'Rotavator - 5 Feet',
      description: 'Heavy duty rotavator for soil preparation and seedbed preparation. Excellent for primary and secondary tillage.',
      category: 'tools',
      subcategory: 'tillage',
      price: 45000,
      quantity: 15,
      rating: 4.5,
      reviewCount: 38,
      brand: 'Fieldking',
      model: 'RT-5',
      size: '5 feet',
      weight: '280kg',
      features: ['5 feet width', 'Heavy duty', 'Soil preparation', 'Seedbed preparation'],
      tags: ['rotavator', 'tillage', 'soil-preparation', 'heavy-duty'],
      status: 'available',
      images: ['/images/rotavator-1.jpg'],
      mainImage: '/images/rotavator-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_tool_002',
      name: 'Seed Drill - 9 Row',
      description: 'Precision seed drill for accurate seed placement and uniform crop establishment. Suitable for various crops.',
      category: 'tools',
      subcategory: 'planting',
      price: 35000,
      quantity: 20,
      rating: 4.3,
      reviewCount: 29,
      brand: 'Khedut',
      model: 'SD-9R',
      size: '9 row',
      weight: '180kg',
      features: ['9-row operation', 'Precision planting', 'Uniform spacing', 'Multi-crop'],
      tags: ['seed-drill', 'planting', 'precision', 'multi-crop'],
      status: 'available',
      images: ['/images/seed-drill-1.jpg'],
      mainImage: '/images/seed-drill-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_tool_003',
      name: 'Sprayer - 16 Liter Backpack',
      description: 'Portable backpack sprayer for pesticide and fertilizer application. Comfortable and efficient for small to medium farms.',
      category: 'tools',
      subcategory: 'spraying',
      price: 2500,
      quantity: 50,
      rating: 4.2,
      reviewCount: 67,
      brand: 'AgriSpray',
      model: 'AS-16L',
      size: '16 liter',
      weight: '4.5kg',
      features: ['16 liter capacity', 'Portable', 'Comfortable', 'Efficient'],
      tags: ['sprayer', 'backpack', 'pesticide', 'portable'],
      status: 'available',
      images: ['/images/sprayer-1.jpg'],
      mainImage: '/images/sprayer-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_tool_004',
      name: 'Plough - Mouldboard 2 Bottom',
      description: 'Heavy duty mouldboard plough for deep tillage and soil inversion. Perfect for preparing new fields.',
      category: 'tools',
      subcategory: 'tillage',
      price: 18000,
      quantity: 25,
      rating: 4.1,
      reviewCount: 22,
      brand: 'Khedut',
      model: 'MP-2B',
      size: '2 bottom',
      weight: '120kg',
      features: ['2 bottom design', 'Deep tillage', 'Soil inversion', 'Heavy duty'],
      tags: ['plough', 'mouldboard', 'deep-tillage', 'soil-inversion'],
      status: 'available',
      images: ['/images/plough-1.jpg'],
      mainImage: '/images/plough-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },

    // Pesticides
    {
      _id: 'equipment_pesticide_001',
      name: 'Insecticide - Imidacloprid 17.8% SL',
      description: 'Systemic insecticide for control of sucking pests like aphids, whiteflies, and thrips. Safe and effective.',
      category: 'pesticides',
      subcategory: 'insecticide',
      price: 450,
      quantity: 80,
      rating: 4.0,
      reviewCount: 45,
      brand: 'Bayer',
      model: 'Confidor',
      size: '250ml',
      weight: '300g',
      features: ['Systemic action', 'Sucking pests', 'Safe', 'Effective'],
      tags: ['insecticide', 'imidacloprid', 'sucking-pests', 'systemic'],
      status: 'available',
      images: ['/images/insecticide-1.jpg'],
      mainImage: '/images/insecticide-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_pesticide_002',
      name: 'Fungicide - Mancozeb 75% WP',
      description: 'Broad spectrum fungicide for control of fungal diseases in vegetables and field crops.',
      category: 'pesticides',
      subcategory: 'fungicide',
      price: 380,
      quantity: 60,
      rating: 4.2,
      reviewCount: 33,
      brand: 'Indofil',
      model: 'Indofil M-45',
      size: '500g',
      weight: '500g',
      features: ['Broad spectrum', 'Fungal diseases', 'Vegetables', 'Field crops'],
      tags: ['fungicide', 'mancozeb', 'broad-spectrum', 'fungal-diseases'],
      status: 'available',
      images: ['/images/fungicide-1.jpg'],
      mainImage: '/images/fungicide-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_pesticide_003',
      name: 'Herbicide - Glyphosate 41% SL',
      description: 'Non-selective herbicide for control of weeds and grasses. Effective for pre-planting weed control.',
      category: 'pesticides',
      subcategory: 'herbicide',
      price: 320,
      quantity: 70,
      rating: 4.1,
      reviewCount: 28,
      brand: 'Monsanto',
      model: 'Roundup',
      size: '500ml',
      weight: '600g',
      features: ['Non-selective', 'Weed control', 'Pre-planting', 'Effective'],
      tags: ['herbicide', 'glyphosate', 'weed-control', 'non-selective'],
      status: 'available',
      images: ['/images/herbicide-1.jpg'],
      mainImage: '/images/herbicide-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },

    // Irrigation Equipment
    {
      _id: 'equipment_irrigation_001',
      name: 'Drip Irrigation Kit - 1 Acre',
      description: 'Complete drip irrigation system for 1 acre. Includes mainline, laterals, emitters, and fittings.',
      category: 'irrigation',
      subcategory: 'drip',
      price: 15000,
      quantity: 30,
      rating: 4.6,
      reviewCount: 41,
      brand: 'Jain Irrigation',
      model: 'DI-1A',
      size: '1 acre',
      weight: '25kg',
      features: ['Complete system', 'Water efficient', 'Easy installation', 'Durable'],
      tags: ['drip-irrigation', 'water-efficient', 'complete-system', '1-acre'],
      status: 'available',
      images: ['/images/drip-irrigation-1.jpg'],
      mainImage: '/images/drip-irrigation-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_irrigation_002',
      name: 'Sprinkler System - 2 HP',
      description: 'Portable sprinkler irrigation system with 2 HP pump. Covers large area efficiently.',
      category: 'irrigation',
      subcategory: 'sprinkler',
      price: 25000,
      quantity: 15,
      rating: 4.4,
      reviewCount: 19,
      brand: 'Kirloskar',
      model: 'KS-2HP',
      size: '2 HP',
      weight: '45kg',
      features: ['2 HP pump', 'Portable', 'Large coverage', 'Efficient'],
      tags: ['sprinkler', '2hp', 'portable', 'large-coverage'],
      status: 'available',
      images: ['/images/sprinkler-1.jpg'],
      mainImage: '/images/sprinkler-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },

    // Soil & Compost
    {
      _id: 'equipment_soil_001',
      name: 'Cocopeat - 5kg Block',
      description: 'Premium cocopeat for potting mix and soil amendment. Excellent water retention and aeration.',
      category: 'soil',
      subcategory: 'growing-medium',
      price: 120,
      quantity: 200,
      rating: 4.5,
      reviewCount: 89,
      brand: 'CocoGrow',
      model: 'CP-5KG',
      size: '5kg block',
      weight: '5kg',
      features: ['Water retention', 'Good aeration', 'Organic', 'Reusable'],
      tags: ['cocopeat', 'growing-medium', 'water-retention', 'organic'],
      status: 'available',
      images: ['/images/cocopeat-1.jpg'],
      mainImage: '/images/cocopeat-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_soil_002',
      name: 'Potting Soil Mix - 20kg',
      description: 'Premium potting soil mix with balanced nutrients for container gardening and nursery plants.',
      category: 'soil',
      subcategory: 'potting-mix',
      price: 350,
      quantity: 100,
      rating: 4.3,
      reviewCount: 56,
      brand: 'Garden Plus',
      model: 'PS-20KG',
      size: '20kg',
      weight: '20kg',
      features: ['Balanced nutrients', 'Container gardening', 'Nursery plants', 'Premium quality'],
      tags: ['potting-soil', 'nutrients', 'container-gardening', 'premium'],
      status: 'available',
      images: ['/images/potting-soil-1.jpg'],
      mainImage: '/images/potting-soil-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },

    // Garden Tools
    {
      _id: 'equipment_garden_001',
      name: 'Garden Tool Kit - 8 Piece',
      description: 'Complete garden tool kit with spade, rake, hoe, pruner, and other essential gardening tools.',
      category: 'garden-tools',
      subcategory: 'hand-tools',
      price: 2500,
      quantity: 40,
      rating: 4.4,
      reviewCount: 73,
      brand: 'GardenPro',
      model: 'GT-8P',
      size: '8 piece set',
      weight: '3.5kg',
      features: ['8 piece set', 'Durable', 'Ergonomic', 'Complete kit'],
      tags: ['garden-tools', 'hand-tools', '8-piece', 'complete-kit'],
      status: 'available',
      images: ['/images/garden-tools-1.jpg'],
      mainImage: '/images/garden-tools-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: 'equipment_garden_002',
      name: 'Pruning Shears - Professional Grade',
      description: 'Professional grade pruning shears for trimming and shaping plants. Sharp blades and comfortable grip.',
      category: 'garden-tools',
      subcategory: 'cutting-tools',
      price: 850,
      quantity: 60,
      rating: 4.6,
      reviewCount: 47,
      brand: 'Fiskars',
      model: 'PS-2000',
      size: '8 inch',
      weight: '0.5kg',
      features: ['Professional grade', 'Sharp blades', 'Comfortable grip', 'Durable'],
      tags: ['pruning-shears', 'professional', 'cutting-tools', 'sharp'],
      status: 'available',
      images: ['/images/pruning-shears-1.jpg'],
      mainImage: '/images/pruning-shears-1.jpg',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ]
};

async function setupDatabase() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db('agri-inventory');
    
    // Clear existing collections
    console.log('Clearing existing collections...');
    await db.collection('users').deleteMany({});
    await db.collection('equipments').deleteMany({});
    await db.collection('orders').deleteMany({});
    await db.collection('payments').deleteMany({});
    await db.collection('logs').deleteMany({});
    
    // Insert users
    console.log('Inserting users...');
    await db.collection('users').insertMany(collections.users);
    
    // Insert equipments
    console.log('Inserting equipments...');
    await db.collection('equipments').insertMany(collections.equipments);
    
    // Create indexes for better performance
    console.log('Creating indexes...');
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('equipments').createIndex({ category: 1 });
    await db.collection('equipments').createIndex({ price: 1 });
    await db.collection('equipments').createIndex({ rating: -1 });
    await db.collection('equipments').createIndex({ name: 'text', description: 'text' });
    await db.collection('orders').createIndex({ user: 1 });
    await db.collection('orders').createIndex({ orderNumber: 1 }, { unique: true });
    await db.collection('payments').createIndex({ order: 1 });
    await db.collection('logs').createIndex({ user: 1 });
    await db.collection('logs').createIndex({ createdAt: -1 });
    
    console.log('Database setup completed successfully!');
    console.log(`Inserted ${collections.users.length} users`);
    console.log(`Inserted ${collections.equipments.length} equipments`);
    console.log('Created indexes for better performance');
    
  } catch (error) {
    console.error('Error setting up database:', error);
  } finally {
    await client.close();
  }
}

// Run the setup
setupDatabase();






