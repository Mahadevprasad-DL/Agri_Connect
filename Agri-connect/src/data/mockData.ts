import { Farmer, Product, SubscriptionBox, CropVote, FarmStory } from '../types';
import { imageConfig } from './imageConfig';

export const farmers: Farmer[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    location: 'karnataka, India',
    story: 'Growing organic vegetables for over 15 years, committed to sustainable farming practices.',
    image: imageConfig.farmers.farmer1,
    crops: ['Tomatoes', 'Carrots', 'Spinach', 'Onions'],
    rating: 4.8,
    experience: '15 years'
  },
  {
    id: '2',
    name: 'Manu',
    location: 'Chamarajanagara , Karnataka, India',
    story: 'Specializing in exotic fruits and following traditional farming methods passed down through generations.',
    image: imageConfig.farmers.farmer2,
    crops: ['Mangoes', 'Bananas', 'Apples', 'Grapes'],
    rating: 4.9,
    experience: '20 years'
  },
  {
    id: '3',
    name: 'Basavanna',
    location: 'Mysuru, Karnataka, India',
    story: 'Pioneer in hydroponic farming, growing pesticide-free vegetables using modern techniques.',
    image: imageConfig.farmers.farmer3,
    crops: ['Bell Peppers', 'Broccoli', 'Cabbage', 'Potatoes'],
    rating: 4.7,
    experience: '10 years'
  },
  {
    id: '4',
    name: 'Lakshmi Devi',
    location: 'Tamil Nadu, India',
    story: 'Growing beautiful flowers and aromatic herbs for local markets and export.',
    image: imageConfig.farmers.farmer4,
    crops: ['Roses', 'Jasmine', 'Marigold', 'Sunflowers'],
    rating: 4.6,
    experience: '12 years'
  }
];

export const products: Product[] = [
  // Fruits
  {
    id: '1',
    name: 'Fresh Mangoes',
    category: 'fruits',
    price: 150,
    unit: 'kg',
    image: imageConfig.products.mangoes,
    farmerId: '2',
    farmerName: 'Priya Sharma',
    seasonal: true,
    inStock: true
  },
  {
    id: '2',
    name: 'Organic Bananas',
    category: 'fruits',
    price: 60,
    unit: 'dozen',
    image: imageConfig.products.bananas,
    farmerId: '2',
    farmerName: 'Priya Sharma',
    seasonal: false,
    inStock: true
  },
  {
    id: '3',
    name: 'Sweet Oranges',
    category: 'fruits',
    price: 80,
    unit: 'kg',
    image: imageConfig.products.oranges,
    farmerId: '2',
    farmerName: 'Priya Sharma',
    seasonal: true,
    inStock: true
  },
  {
    id: '4',
    name: 'Fresh Apples',
    category: 'fruits',
    price: 120,
    unit: 'kg',
    image: imageConfig.products.apples,
    farmerId: '2',
    farmerName: 'Priya Sharma',
    seasonal: false,
    inStock: true
  },
  {
    id: '5',
    name: 'Green Grapes',
    category: 'fruits',
    price: 100,
    unit: 'kg',
    image: imageConfig.products.grapes,
    farmerId: '2',
    farmerName: 'Priya Sharma',
    seasonal: true,
    inStock: true
  },
  {
    id: '6',
    name: 'Fresh Strawberries',
    category: 'fruits',
    price: 200,
    unit: 'kg',
    image: imageConfig.products.strawberries,
    farmerId: '2',
    farmerName: 'Priya Sharma',
    seasonal: true,
    inStock: true
  },
  
  // Vegetables
  {
    id: '7',
    name: 'Fresh Tomatoes',
    category: 'vegetables',
    price: 40,
    unit: 'kg',
    image: imageConfig.products.tomatoes,
    farmerId: '1',
    farmerName: 'Rajesh Kumar',
    seasonal: false,
    inStock: true
  },
  {
    id: '8',
    name: 'Organic Carrots',
    category: 'vegetables',
    price: 35,
    unit: 'kg',
    image: imageConfig.products.carrots,
    farmerId: '1',
    farmerName: 'Rajesh Kumar',
    seasonal: false,
    inStock: true
  },
  {
    id: '9',
    name: 'Fresh Spinach',
    category: 'vegetables',
    price: 25,
    unit: 'bundle',
    image: imageConfig.products.spinach,
    farmerId: '1',
    farmerName: 'Rajesh Kumar',
    seasonal: false,
    inStock: true
  },
  {
    id: '10',
    name: 'Bell Peppers',
    category: 'vegetables',
    price: 60,
    unit: 'kg',
    image: imageConfig.products.bellPeppers,
    farmerId: '3',
    farmerName: 'Suresh Patel',
    seasonal: false,
    inStock: true
  },
  {
    id: '11',
    name: 'Fresh Broccoli',
    category: 'vegetables',
    price: 80,
    unit: 'kg',
    image: imageConfig.products.broccoli,
    farmerId: '3',
    farmerName: 'Suresh Patel',
    seasonal: false,
    inStock: true
  },
 
  {
    id: '13',
    name: 'Fresh Potatoes',
    category: 'vegetables',
    price: 25,
    unit: 'kg',
    image: imageConfig.products.potatoes,
    farmerId: '3',
    farmerName: 'Suresh Patel',
    seasonal: false,
    inStock: true
  },
 
  
  // Flowers
  {
    id: '15',
    name: 'Fresh Roses',
    category: 'flowers',
    price: 100,
    unit: 'dozen',
    image: imageConfig.products.roses,
    farmerId: '4',
    farmerName: 'Lakshmi Devi',
    seasonal: false,
    inStock: true
  },
  {
    id: '16',
    name: 'Jasmine Flowers',
    category: 'flowers',
    price: 80,
    unit: '100g',
    image: imageConfig.products.jasmine,
    farmerId: '4',
    farmerName: 'Lakshmi Devi',
    seasonal: false,
    inStock: true
  },
  {
    id: '17',
    name: 'Marigold Flowers',
    category: 'flowers',
    price: 50,
    unit: 'kg',
    image: imageConfig.products.marigold,
    farmerId: '4',
    farmerName: 'Lakshmi Devi',
    seasonal: false,
    inStock: true
  },
 
];

export const subscriptionBoxes: SubscriptionBox[] = [
  {
    id: '1',
    name: 'Family Essentials',
    description: 'Perfect for families of 4-5 members. Includes seasonal vegetables, fruits, and basic herbs.',
    price: 1200,
    items: ['5kg Mixed Vegetables', '3kg Seasonal Fruits', 'Fresh Herbs Bundle', 'Organic Spices 500g'],
    image: imageConfig.subscription.familyEssentials
  },
  {
    id: '2',
    name: 'Fruit Lover',
    description: 'For those who love fresh, seasonal fruits. Hand-picked premium quality fruits.',
    price: 800,
    items: ['2kg Seasonal Fruits', '1kg Exotic Fruits', 'Fresh Fruit Juices 2 bottles', 'Dried Fruits 500g'],
    image: imageConfig.subscription.fruitLover,
    popular: true
  },
  {
    id: '3',
    name: 'Organic Premium',
    description: 'Premium organic produce grown without pesticides. For health-conscious families.',
    price: 1500,
    items: ['4kg Organic Vegetables', '2kg Organic Fruits', 'Organic Herbs & Spices', 'Organic Honey 500g'],
    image: imageConfig.subscription.organicPremium
  }
];

export const cropVotes: CropVote[] = [
  {
    id: '1',
    name: 'Dragon Fruit',
    category: 'fruits',
    image: imageConfig.cropVotes.dragonFruit,
    votes: 245,
    userVoted: null
  },
  {
    id: '2',
    name: 'Purple Cabbage',
    category: 'vegetables',
    image: imageConfig.cropVotes.purpleCabbage,
    votes: 189,
    userVoted: null
  },
  {
    id: '3',
    name: 'Orchids',
    category: 'flowers',
    image: imageConfig.cropVotes.orchids,
    votes: 156,
    userVoted: null
  },
  {
    id: '4',
    name: 'Avocado',
    category: 'fruits',
    image: imageConfig.cropVotes.avocado,
    votes: 298,
    userVoted: null
  },
  {
    id: '5',
    name: 'Kale',
    category: 'vegetables',
    image: imageConfig.cropVotes.kale,
    votes: 167,
    userVoted: null
  },
  
];

export const farmStories: FarmStory[] = [
  {
    id: '1',
    title: 'From Seed to Harvest',
    description: 'Follow the journey of our organic tomatoes from planting to your plate.',
    image: imageConfig.stories.story1,
    farmerName: 'Rajesh Kumar',
    date: '2024-01-15'
  },
  {
    id: '2',
    title: 'Traditional Farming Methods',
    description: 'How we maintain soil health using ancient wisdom and modern science.',
    image: imageConfig.stories.story2,
    farmerName: 'Manu',
    date: '2024-01-12'
  },
  {
    id: '3',
    title: 'Sustainable Water Management',
    description: 'Our innovative irrigation systems that conserve water while maximizing yield.',
    image: imageConfig.stories.story3,
    farmerName: 'Basavanna',
    date: '2024-01-10'
  },
  {
    id: '4',
    title: 'Flower Power',
    description: 'The beauty and business of growing flowers for both local and export markets.',
    image: imageConfig.stories.story4,
    farmerName: 'Lakshmi Devi',
    date: '2024-01-08'
  },
  {
    id: '5',
    title: 'Organic Certification Journey',
    description: 'The challenges and rewards of becoming a certified organic farmer.',
    image: imageConfig.stories.story5,
    farmerName: 'Rajesh Kumar',
    date: '2024-01-05'
  },
  {
    id: '6',
    title: 'Community Impact',
    description: 'How sustainable farming practices are transforming our local community.',
    image: imageConfig.stories.story6,
    farmerName: 'Priya Sharma',
    date: '2024-01-03'
  },
  {
    id: '7',
    title: 'Technology in Agriculture',
    description: 'Embracing modern technology while preserving traditional farming values.',
    image: imageConfig.stories.story7,
    farmerName: 'Suresh Patel',
    date: '2024-01-01'
  },
  {
    id: '8',
    title: 'Seasonal Farming Calendar',
    description: 'Understanding the rhythm of seasons and how it guides our farming practices.',
    image: imageConfig.stories.story8,
    farmerName: 'Lakshmi Devi',
    date: '2023-12-28'
  }
];