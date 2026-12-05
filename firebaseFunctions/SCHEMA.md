# Firestore Database Schema

## Collections

### orders
```
orders/{orderId}
├── createdAt: Timestamp
├── updatedAt: Timestamp
├── customerId: string
├── vendorId: string
├── items: [{ productId, quantity, price }]
├── total: number
├── status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
├── customerPhone: string
├── customerName: string
├── customerEmail: string
├── vendorPhone: string
├── vendorName: string
├── trackingNumber: string (optional)
└── expectedDelivery: Timestamp (optional)
```

### customers
```
customers/{customerId}
├── name: string
├── email: string
├── phone: string
├── createdAt: Timestamp
└── preferences: {}
```

### vendors
```
vendors/{vendorId}
├── name: string
├── phone: string
├── email: string
├── createdAt: Timestamp
└── settings: {}
```

### whatsappMessages
```
whatsappMessages/{messageId}
├── orderId: string
├── to: string
├── message: string
├── sentAt: Timestamp
├── status: 'pending' | 'sent' | 'failed'
└── error: string (optional)
```

## Notifications Flow

1. **Order Placed** (status: 'pending')
   - Triggers: customer notification (awaiting approval)
   - Triggers: vendor notification (new order requires attention)

2. **Order Confirmed** (status: 'confirmed')
   - Triggers: customer notification (order confirmed, awaiting transit)

3. **Order Shipped** (status: 'shipped')
   - Triggers: customer notification (on transit, 30min-3hrs delivery)

## Indexes Required

Create in Firebase Console:
- `orders` → `status` (single field)
- `orders` → `customerPhone` (single field)
- `orders` → `vendorPhone` (single field)
- `orders` → `createdAt` (single field)