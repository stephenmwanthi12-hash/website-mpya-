# Wolangalan Apothecary

Pure, sustainably-sourced medicinal herbs for wellness and healing. Traditional wisdom meets modern wellness.

## Development

```bash
npm install
npm run dev
```

The development server will be available at `http://localhost:5173`

## Deployment

This site is automatically deployed to Netlify when changes are pushed to the master branch.

### Manual Deployment (Netlify)

Drag and drop the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop) after running `npm run build`.

## Project Structure

```
src/
├── pages/           # Page components
├── components/      # Reusable components (Header, Footer)
├── contexts/        # React contexts (Cart, User, Admin, WhatsApp)
├── styles/          # CSS/Tailwind imports
└── main.tsx         # Application entry point

firebaseFunctions/   # Firebase Functions for WhatsApp notifications
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Technologies

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM 6

## WhatsApp Order Notifications ⚙️

This project includes an automated WhatsApp notification system for order status updates.

### Features

When a customer places an order:
1. **Order Placed**: Sends notification to customer ("awaiting approval") and vendor ("needs attention")
2. **Order Confirmed**: Notifies customer ("order confirmed, awaiting transit")
3. **Order Shipped**: Notifies customer ("on transit, 30min-3hrs delivery")

### Setup Instructions

#### 1. Set up Firebase Project

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Firestore Database
3. Enable Authentication (optional)
4. Copy your Firebase config to `.env.local`:

```bash
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id
```

#### 2. Set up WhatsApp Business API

1. Apply for WhatsApp Business API at [developers.facebook.com](https://developers.facebook.com/)
2. Get your Phone Number ID and Access Token
3. Configure webhook URL to: `https://your-domain.com/.netlify/functions/webhook`

#### 3. Deploy Firebase Functions

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Set WhatsApp credentials
firebase functions:config:set whatsapp.token="YOUR_ACCESS_TOKEN"
firebase functions:config:set whatsapp.phone_id="YOUR_PHONE_ID"

# Deploy functions
cd firebaseFunctions
npm install
firebase deploy --only functions
```

#### 4. Database Schema

The system uses these Firestore collections:
- `orders` - Order records with status tracking
- `customers` - Customer information
- `vendors` - Vendor information
- `whatsappMessages` - Message queue

See `firebaseFunctions/SCHEMA.md` for full schema.

#### 5. Order Status Flow

```mermaid
graph LR
    A[Customer Places Order] --> B{Status: pending}
    B --> C[Notify Customer: Awaiting approval]
    B --> D[Notify Vendor: New order]
    D --> E{Vendor confirms}
    E --> F[Status: confirmed]
    F --> G[Notify Customer: Confirmed, awaiting transit]
    G --> H{Vendor ships}
    H --> I[Status: shipped]
    I --> J[Notify Customer: On transit, 30min-3hrs]
```

## Global Accessibility & IP Configuration

The site is configured to be accessible from all IP addresses worldwide. This ensures customers can access the e-commerce platform regardless of their location.

### Configuration Details

- **CDN**: Netlify's global CDN provides edge caching and global distribution
- **CORS**: All origins are allowed (`Access-Control-Allow-Origin: *`)
- **Cache Headers**: Static assets cached for 1 year, HTML files fresh on each visit
- **Health Check**: `/.netlify/functions/health` endpoint available for monitoring

### IP Whitelist (Currently Open to All IPs)

The `netlify/ip-config.json` file tracks IP restrictions (currently empty, meaning all IPs allowed). To add IP restrictions, you would need:

1. **Cloudflare**: Add an IP Access Rule in the Cloudflare dashboard
2. **Custom Edge Function**: Create a function to check request origin IPs

### Customer Access from Different IPs

Customers can now access the site from:
- Mobile networks
- Home internet
- Corporate networks
- Public Wi-Fi
- International locations

No IP-based restrictions are in place, ensuring maximum accessibility.

## Admin Access

The admin dashboard is protected with a 2-step authentication:
- **Password:** `kidchunde1!`
- **Secret Code:** `ngami001`
- **PIN:** `4678`

Access: Go to `your-site-url/admin` - you will be redirected to `/admin-login` for authentication.

**⚠️ WARNING:** This authentication is NOT secure for production. Implement server-side authentication for real deployments.

## Deployment Configuration

### GitHub Actions Secrets

To enable automatic deployment, configure these GitHub secrets:

1. **NETLIFY_AUTH_TOKEN** - Your Netlify personal access token
2. **NETLIFY_SITE_ID** - Your Netlify site ID (found in Site settings → General)

### Site ID Location

Your Site ID can be found in:
- Netlify Dashboard → Site settings → General → Site information

🤖 Generated with [Claude Code](https://claude.com/claude-code)

