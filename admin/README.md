# Admin Dashboard - Herbal Glow Apothecary

This is the administrative interface for managing the Herbal Glow Apothecary website. It links to and manages products for the main public website.

## Structure

```
admin/
├── index.html          # Main admin dashboard (hosted at /admin/)
├── login.html          # Login page with 2-factor authentication
├── api/
│   └── products.js     # Mock API for product data management
└── README.md           # This file
```

## Access

Navigate to your live website and add `/admin` to the URL:
- Example: `https://website-mpya-new.netlify.app/admin/`

### Login

Once you access the admin page, you will be prompted to log in using a 2-step authentication process:

**Step 1:** Enter Password and Secret Code
**Step 2:** Enter 4-digit PIN

**Default Credentials (Development Only):**
- Password: `kidchunde1!`
- Secret Code: `ngami001`
- PIN: `4678`

**⚠️ IMPORTANT:** Client-side authentication is NOT secure for production. For real production use:
1. Move authentication to a backend server
2. Use proper password hashing (bcrypt, argon2)
3. Store credentials securely (never in client-side code)
4. Implement session management with secure cookies or JWT tokens
5. Enable HTTPS for all admin communications

## Features

### Dashboard
- View total products, active products, draft products, and orders
- See recent products added to the store
- Quick statistics overview
- Add new products directly from the dashboard

### Product Management
- **Add New Product**: Create new products with all details
- **Edit Products**: Modify existing product information
- **Delete Products**: Remove products from the store
- **Product Status**: Set products as Draft, Active, or Inactive

### Product Fields
When adding/editing products, you can set:
- Product Name
- Category (Adaptogens, Digestive Herbs, Immune Support, Calming Herbs, Liver Support)
- Description
- Price and Compare Price
- SKU (Stock Keeping Unit)
- Stock Quantity
- Status
- Featured status
- Image URLs
- Benefits list
- Ingredients
- Usage instructions

## How It Links to the Main Site

The admin dashboard shares the same color scheme and branding as the main website:
- Same emerald/teal color palette
- Same typography (Inter font)
- Same UI components (cards, buttons, forms)

Product data managed in the admin dashboard will be reflected on the main website's product pages.

## Deployment

### For Static Hosting
1. Upload the entire `admin/` folder to your hosting provider
2. Configure your hosting to serve `admin/index.html` when accessing `/admin`

### For Vercel/Netlify
1. Set the admin site as a separate project or subdirectory
2. Configure redirects to serve `admin/index.html` at `/admin`
3. The netlify.toml file has already been configured with proper redirects

## Technical Details

### Current Implementation
- Uses Tailwind CSS for styling
- Uses Alpine.js for reactivity (no build step required)
- Pure client-side JavaScript
- Mock API that can be replaced with a real backend
- 2-step authentication (password + secret code, then 4-digit PIN)

### Credentials Location
The credentials are defined in `/src/contexts/AdminContext.tsx` for the React app:
- Password: `ADMIN_PASSWORD`
- Secret Code: `ADMIN_SECRET_CODE`
- PIN: `ADMIN_PIN`

## Security

⚠️ **Important**: This is a basic implementation. For production use:

1. Add authentication (login required for admin access)
2. Implement proper API security (CORS, rate limiting)
3. Add CSRF protection for forms
4. Validate and sanitize all user input
5. Use HTTPS for all admin communications

## Customization

To modify:
- Edit `admin/index.html` for UI changes
- Edit `admin/api/products.js` for mock data structure
- Adjust Tailwind colors in the `<script>` tag in `<head>`
- Update credentials in `src/contexts/AdminContext.tsx` for React app

## Quick Links

- [Main Website](./index.html)
- [Admin Dashboard](./admin/index.html)
- [Admin Login](./admin/login.html)