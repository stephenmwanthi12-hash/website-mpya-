/**
 * Admin API - Products Management
 * Links the admin dashboard to the main website's product data
 *
 * This is a mock API implementation. In production, connect to your database.
 */

const products = [
  {
    id: 1,
    name: 'Ashwagandha Root Powder',
    slug: 'ashwagandha-root-powder',
    category: 'Adaptogens',
    description: 'Adaptogenic herb for stress reduction and energy balance',
    price: 24.99,
    compare_price: null,
    sku: 'ASH-001',
    stock_quantity: 120,
    status: 'active',
    is_featured: false,
    image: '/images/products/ashwagandha.jpg',
    alt_image: '/images/products/ashwagandha-alt.jpg',
    benefits: [
      'Reduces stress and anxiety',
      'Promotes better sleep quality',
      'Supports healthy energy levels',
      'Adaptogenic properties'
    ],
    ingredients: 'Organic Ashwagandha Root (Withania somnifera) - Powdered',
    usage: 'Mix 1/2 to 1 teaspoon daily with warm water, milk, or smoothie.',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 2,
    name: 'Dandelion Root Extract',
    slug: 'dandelion-root-extract',
    category: 'Digestive Herbs',
    description: 'Natural liver support and digestive health blend',
    price: 19.99,
    compare_price: null,
    sku: 'DAL-002',
    stock_quantity: 85,
    status: 'active',
    is_featured: true,
    image: '/images/products/dandelion.jpg',
    alt_image: '/images/products/dandelion-alt.jpg',
    benefits: [
      'Supports liver function',
      'Aids digestion',
      'Natural diuretic',
      'Rich in antioxidants'
    ],
    ingredients: 'Organic Dandelion Root - Extract Powder',
    usage: 'Take 1 capsule daily or mix into your morning tea.',
    created_at: '2024-01-20T14:30:00Z',
    updated_at: '2024-01-20T14:30:00Z'
  },
  {
    id: 3,
    name: 'Elderberry Immune Blend',
    slug: 'elderberry-immune-blend',
    category: 'Immune Support',
    description: 'Vitamin C rich formula for seasonal immune support',
    price: 22.99,
    compare_price: 29.99,
    sku: 'ELD-003',
    stock_quantity: 200,
    status: 'active',
    is_featured: true,
    image: '/images/products/elderberry.jpg',
    alt_image: '/images/products/elderberry-alt.jpg',
    benefits: [
      'Boosts immune system',
      'High in vitamin C',
      'Antioxidant properties',
      'Supports cold/flu recovery'
    ],
    ingredients: 'Organic Elderberry Extract, Vitamin C, Ginger Root',
    usage: 'Mix 1 tablespoon in warm water daily during cold season.',
    created_at: '2024-02-01T09:15:00Z',
    updated_at: '2024-02-01T09:15:00Z'
  },
  {
    id: 4,
    name: 'Chamomile Calming Tea',
    slug: 'chamomile-calming-tea',
    category: 'Calming Herbs',
    description: 'Relaxing herbal tea for restful sleep and stress relief',
    price: 16.99,
    compare_price: null,
    sku: 'CHM-004',
    stock_quantity: 150,
    status: 'active',
    is_featured: false,
    image: '/images/products/chamomile.jpg',
    alt_image: '/images/products/chamomile-alt.jpg',
    benefits: [
      'Promotes relaxation',
      'Supports restful sleep',
      'Soothes digestive discomfort',
      'Antispasmodic properties'
    ],
    ingredients: 'Organic Chamomile Flowers - Loose',
    usage: 'Steep 1 tsp in hot water for 5-10 minutes. Drink 30 min before bed.',
    created_at: '2024-02-10T11:45:00Z',
    updated_at: '2024-02-10T11:45:00Z'
  }
];

// Product Categories
const categories = [
  { id: 1, name: 'Adaptogens', slug: 'adaptogens', description: 'Herbs that help the body adapt to stress' },
  { id: 2, name: 'Digestive Herbs', slug: 'digestive-herbs', description: 'Support for digestive health and function' },
  { id: 3, name: 'Immune Support', slug: 'immune-support', description: 'Boost your body\'s natural defenses' },
  { id: 4, name: 'Calming Herbs', slug: 'calming-herbs', description: 'Promote relaxation and restful sleep' },
  { id: 5, name: 'Liver Support', slug: 'liver-support', description: 'Essential herbs for liver health' }
];

module.exports = { products, categories };