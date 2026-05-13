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

  const eqs = [
    { 
      name: 'Tractor Model A', 
      description: 'High power tractor', 
      category: 'tractors', 
      price: 45000, 
      quantity: 5, 
      rating: 4.5,
      mainImage: '/products/tracktor.jpg',
      images: ['/products/tracktor.jpg']
    },
    { 
      name: 'Rotavator', 
      description: 'Soil tilling machine', 
      category: 'machines', 
      price: 12000, 
      quantity: 10, 
      rating: 4.1,
      mainImage: '/products/rotavator.jpg',
      images: ['/products/rotavator.jpg']
    },
    { 
      name: 'Seed Drill', 
      description: 'Seeding machine', 
      category: 'seed drills', 
      price: 8000, 
      quantity: 7, 
      rating: 3.9,
      mainImage: '/products/seddrill.jpg',
      images: ['/products/seddrill.jpg']
    },
    { 
      name: 'Hybrid Maize Seeds', 
      description: 'High yield seeds', 
      category: 'seeds', 
      price: 150, 
      quantity: 200, 
      rating: 4.2,
      mainImage: '/products/maize.jpg',
      images: ['/products/maize.jpg']
    },
    { 
      name: 'NPK Fertilizer 10:26:26', 
      description: 'Balanced fertilizer', 
      category: 'fertilizers', 
      price: 900, 
      quantity: 50, 
      rating: 4.0,
      mainImage: '/products/NPK.jpg',
      images: ['/products/NPK.jpg']
    },

    // Additional Seeds
    {
      name: 'Wheat Seeds - HD 3086',
      description: 'High yielding wheat variety suitable for irrigated conditions with excellent grain quality.',
      category: 'seeds',
      price: 280,
      quantity: 180,
      rating: 4.4,
      mainImage: '/products/wheatseed.jpg',
      images: ['/products/wheatseed.jpg']
    },
    {
      name: 'Tomato Seeds - Hybrid F1',
      description: 'High yielding tomato hybrid seeds with excellent fruit quality and disease resistance.',
      category: 'seeds',
      price: 180,
      quantity: 300,
      rating: 4.2,
      mainImage: '/products/tomato.jpg',
      images: ['/products/tomato.jpg']
    },

    // Pesticides
    {
      name: 'Insecticide - Imidacloprid 17.8% SL',
      description: 'Systemic insecticide for control of sucking pests like aphids, whiteflies, and thrips.',
      category: 'pesticides',
      price: 450,
      quantity: 80,
      rating: 4.0,
      mainImage: '/products/insect.jpg',
      images: ['/products/insect.jpg']
    },
    {
      name: 'Fungicide - Mancozeb 75% WP',
      description: 'Broad spectrum fungicide for control of fungal diseases in vegetables and field crops.',
      category: 'pesticides',
      price: 380,
      quantity: 60,
      rating: 4.2,
      mainImage: '/products/fung.jpg',
      images: ['/products/fung.jpg']
    },
    {
      name: 'Herbicide - Glyphosate 41% SL',
      description: 'Non-selective herbicide for control of weeds and grasses. Effective for pre-planting weed control.',
      category: 'pesticides',
      price: 320,
      quantity: 70,
      rating: 4.1,
      mainImage: '/products/her.jpg',
      images: ['/products/her.jpg']
    },

    // Agricultural Tool Kits
    {
      name: 'Garden Tool Kit - 8 Piece',
      description: 'Complete garden tool kit with spade, rake, hoe, pruner, and other essential gardening tools.',
      category: 'garden-tools',
      price: 2500,
      quantity: 40,
      rating: 4.4,
      mainImage: '/products/toolkit.jpg',
      images: ['/products/toolkit.jpg']
    },
    {
      name: 'Pruning Shears - Professional Grade',
      description: 'Professional grade pruning shears for trimming and shaping plants. Sharp blades and comfortable grip.',
      category: 'garden-tools',
      price: 850,
      quantity: 60,
      rating: 4.6,
      mainImage: '/products/profesionalgrade.jpg',
      images: ['/products/profesionalgrade.jpg']
    },
    {
      name: 'Sprayer - 16 Liter Backpack',
      description: 'Portable backpack sprayer for pesticide and fertilizer application. Comfortable and efficient.',
      category: 'tools',
      price: 2500,
      quantity: 50,
      rating: 4.2,
      mainImage: '/products/spray.jpg',
      images: ['/products/spray.jpg']
    }
  ];

  await Equipment.insertMany(eqs);
  console.log('Seeded DB with users and equipments');
  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });
