# Wolangalan Apothecary

Pure, sustainably-sourced medicinal herbs for wellness and healing. Traditional wisdom meets modern wellness.

## Development

```bash
npm install
npm run dev
```

The development server will be available at `http://localhost:5173`

## Deployment

This site is automatically deployed to Vercel when changes are pushed to the main branch.

### Manual Deployment (Vercel)

1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel --prod`
3. Follow the prompts

### Manual Deployment (Netlify)

Drag and drop the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop) after running `npm run build`.

## Project Structure

```
src/
├── pages/           # Page components
├── components/      # Reusable components (Header, Footer)
├── contexts/        # React contexts (Cart, User, Admin)
├── styles/          # CSS/Tailwind imports
└── main.tsx         # Application entry point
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

🤖 Generated with [Claude Code](https://claude.com/claude-code)