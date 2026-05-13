require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Equipment = require('./models/Equipment');
const bcrypt = require('bcryptjs');

const run = async () => {
  await connectDB(process.env.MONGO_URI);
  // remove
  await User.deleteMany({});
  await Equipment.deleteMany({});

  const salt = await bcrypt.genSalt(10);
  const admin = new User({
    name: 'Admin',
    email: 'admin@agri.com',
    password: await bcrypt.hash('admin123', salt),
    role: 'admin'
  });
  const manager = new User({
    name: 'Manager',
    email: 'manager@agri.com',
    password: await bcrypt.hash('manager123', salt),
    role: 'manager'
  });
  const customer = new User({
    name: 'Customer',
    email: 'customer@agri.com',
    password: await bcrypt.hash('customer123', salt),
    role: 'customer'
  });
  await admin.save(); await manager.save(); await customer.save();

  const products = [
    // Seeds
    {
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
      mainImage: 'https://images.unsplash.com/photo-1600423115367-2233b7c2d7d2?q=80&w=1200&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1560785496-3d8f8f1a82b5?q=80&w=1200&auto=format&fit=crop'
      ],
      tags: ['hybrid', 'maize', 'high-yield', 'drought-resistant'],
      discount: 10,
      isFeatured: true,
      isNew: false,
      specifications: {
        'Germination Rate': '95%',
        'Maturity Days': '110-120',
        'Yield Potential': '8-10 tons/hectare',
        'Plant Height': '180-200cm'
      }
    },
    {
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
      mainImage: 'frontend\public\products\basmati.jpg',
      images: [
        'frontend\public\products\basmati.jpg'
      ],
      tags: ['basmati', 'rice', 'aromatic', 'premium'],
      isNew: true
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1546470427-e158a5a9b2b5?q=80&w=1200&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1506806732259-39c2d0268443?q=80&w=1200&auto=format&fit=crop'
      ],
      tags: ['tomato', 'hybrid', 'vegetable', 'high-yield']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1528821154947-1aa3d1d4dd2d?q=80&w=1200&auto=format&fit=crop',
      tags: ['wheat', 'cereal', 'high-yield', 'rust-resistant']
    },

    // Fertilizers
    {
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
      mainImage: 'https://plus.unsplash.com/premium_photo-1705338026411-00639520a438?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmFzbWF0aSUyMHJpY2V8ZW58MHx8MHx8fDA%3D',
      tags: ['npk', 'fertilizer', 'balanced', 'all-crops'],
      isFeatured: true
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1587304071190-66c8613b05b1?q=80&w=1200&auto=format&fit=crop',
      tags: ['urea', 'nitrogen', 'fertilizer', 'vegetative-growth']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1623692909882-7b761ba9d38e?q=80&w=1200&auto=format&fit=crop',
      tags: ['dap', 'phosphorus', 'fertilizer', 'root-development']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1200&auto=format&fit=crop',
      tags: ['organic', 'vermicompost', 'soil-fertility', 'eco-friendly'],
      isNew: true
    },

    // Tractors
    {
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
      mainImage: 'https://images.unsplash.com/photo-1605111224765-2b4b51dd7bd2?q=80&w=1200&auto=format&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1605106702843-013576b48c83?q=80&w=1200&auto=format&fit=crop'
      ],
      tags: ['tractor', 'mahindra', '45hp', 'utility'],
      discount: 6,
      isFeatured: true,
      specifications: {
        'Engine Power': '45 HP',
        'Fuel Tank': '50 liters',
        'Transmission': '8F+2R',
        'Hydraulic Lift': '1500kg'
      }
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1601764293272-8b2f88f0d7f1?q=80&w=1200&auto=format&fit=crop',
      tags: ['tractor', 'john-deere', '50hp', 'commercial']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1615817497060-2aa5d4e5c6f8?q=80&w=1200&auto=format&fit=crop',
      tags: ['tractor', 'sonalika', '35hp', 'compact']
    },

    // Harvesters
    {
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
      mainImage: 'https://images.unsplash.com/photo-1567375693482-65bebe5031ae?q=80&w=1200&auto=format&fit=crop',
      tags: ['harvester', 'combine', 'new-holland', 'multi-crop'],
      isFeatured: true
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1596387084769-5bfb6f12e726?q=80&w=1200&auto=format&fit=crop',
      tags: ['harvester', 'potato', '2-row', 'specialized']
    },

    // Agricultural Tools
    {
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
      mainImage: 'https://images.unsplash.com/photo-1603297632363-6c1c13c37012?q=80&w=1200&auto=format&fit=crop',
      tags: ['rotavator', 'tillage', 'soil-preparation', 'heavy-duty']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1603297631739-6b4c3d905c24?q=80&w=1200&auto=format&fit=crop',
      tags: ['seed-drill', 'planting', 'precision', 'multi-crop']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop',
      tags: ['sprayer', 'backpack', 'pesticide', 'portable']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1590595492908-8a4a8988e85b?q=80&w=1200&auto=format&fit=crop',
      tags: ['plough', 'mouldboard', 'deep-tillage', 'soil-inversion']
    },

    // Pesticides
    {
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
      mainImage: 'https://images.unsplash.com/photo-1622445278864-8fe1544685c2?q=80&w=1200&auto=format&fit=crop',
      tags: ['insecticide', 'imidacloprid', 'sucking-pests', 'systemic']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1594125670778-4c508d57f075?q=80&w=1200&auto=format&fit=crop',
      tags: ['fungicide', 'mancozeb', 'broad-spectrum', 'fungal-diseases']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1562192836-4c7f1f8c9d6f?q=80&w=1200&auto=format&fit=crop',
      tags: ['herbicide', 'glyphosate', 'weed-control', 'non-selective']
    },

    // Irrigation Equipment
    {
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
      mainImage: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?q=80&w=1200&auto=format&fit=crop',
      tags: ['drip-irrigation', 'water-efficient', 'complete-system', '1-acre']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1602529712070-9e18cba5d1c1?q=80&w=1200&auto=format&fit=crop',
      tags: ['sprinkler', '2hp', 'portable', 'large-coverage']
    },

    // Soil & Compost
    {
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
      mainImage: 'https://images.unsplash.com/photo-1524594227089-9b7a5f5e4f5e?q=80&w=1200&auto=format&fit=crop',
      tags: ['cocopeat', 'growing-medium', 'water-retention', 'organic']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1524594073126-0f0654e20314?q=80&w=1200&auto=format&fit=crop',
      tags: ['potting-soil', 'nutrients', 'container-gardening', 'premium']
    },

    // Garden Tools
    {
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
      mainImage: 'https://images.unsplash.com/photo-1592296081908-2a98e3a1b746?q=80&w=1200&auto=format&fit=crop',
      tags: ['garden-tools', 'hand-tools', '8-piece', 'complete-kit']
    },
    {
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
      mainImage: 'https://images.unsplash.com/photo-1568051243857-9828d3e3d31d?q=80&w=1200&auto=format&fit=crop',
      tags: ['pruning-shears', 'professional', 'cutting-tools', 'sharp']
    }
  ];

  await Equipment.insertMany(products);
  console.log(`Seeded DB with users and ${products.length} agricultural products`);
  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });



