# Snus O'Clock - Premium Nicotine Pouches

A modern e-commerce site for premium nicotine pouches with brand selection, shopping cart, and email order processing via Brevo.

## Features

- **Brand Selection**: Choose from premium snus brands (currently Pablo)
- **Product Catalog**: Detailed product listings with flavors, strengths, and pricing
- **Shopping Cart**: Add/remove items with real-time price calculation
- **Checkout Form**: Customer information collection (name, surname, address, phone, email)
- **Email Integration**: Automatic order emails sent to `snusoclock.cy@gmail.com` via Brevo API
- **Modern UI**: Dark theme with responsive design using Tailwind CSS

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory:
```env
BREVO_API_KEY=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
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the site.

## How It Works

1. **Homepage**: Select Pablo brand from the brand selection screen
2. **Products**: Browse Pablo products, add items to cart
3. **Checkout**: Fill customer information form
4. **Order Processing**: 
   - Form submits to `/api/order` endpoint
   - Order details and customer info sent via Brevo API
   - Email received at `snusoclock.cy@gmail.com`

## Project Structure

```
src/app/
├── page.tsx              # Homepage with brand selection
├── brand/
│   └── pablo/
│       └── page.tsx      # Pablo products and checkout
└── api/
    └── order/
        └── route.ts      # Brevo email integration
```

## Available Products (Pablo)

- **Pablo Ice** - Cool Mint (50mg/g) - €4.99
- **Pablo Red** - Energy Drink (50mg/g) - €5.29  
- **Pablo Purple** - Grape (50mg/g) - €4.99
- **Pablo Gold** - Rum Cola (30mg/g) - €4.79

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Add `BREVO_API_KEY` environment variable in Vercel dashboard
4. Deploy

### Other Platforms
Ensure the platform supports:
- Next.js 14+ with App Router
- Environment variables
- Serverless functions for API routes

## Email Configuration

The site uses Brevo (Sendinblue) for email delivery:
- Recipient: `snusoclock.cy@gmail.com`
- Template: Professional HTML order summary
- Content: Customer details + order items + total price

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - HTTP client for Brevo API
- **React Hooks** - State management
