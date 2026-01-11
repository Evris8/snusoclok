# Snus O'Clock - Pure HTML/JS Version

This is a simple HTML/JavaScript version of your snus shop that you can easily understand and modify.

## Files

- **index.html** - The main website (everything in one file)
- **api-order.js** - Backend server for email sending
- **package.json** - Node.js dependencies

## How to Run

### 1. Install dependencies
```bash
npm install express cors axios dotenv nodemon
```

### 2. Start the server
```bash
npm start
# or for development:
npm run dev
```

### 3. Open the website
Open `index.html` in your browser or go to http://localhost:3001

## What to Change

### Email Service (IMPORTANT)

In `api-order.js`, you can switch between email services:

**Option 1: Brevo (current)**
```javascript
await sendEmailWithBrevo(emailHtml, customer, totalPrice);
```

**Option 2: Resend (easier)**
1. Sign up at https://resend.com
2. Get your API key
3. Update the `resend.apiKey` in `api-order.js`
4. Change to:
```javascript
await sendEmailWithResend(emailHtml, customer, totalPrice);
```

### Products

In `index.html`, find the `pabloProducts` array:
```javascript
const pabloProducts = [
    {
        id: 'pablo-ice',
        name: 'Pablo Ice',
        flavor: 'Cool Mint',
        strength: '50mg/g',
        price: 4.99,
        cans: 20,
        description: 'Intense mint flavor with extra strong nicotine kick'
    },
    // Add more products here...
];
```

### Email Recipient

In `api-order.js`, change this line:
```javascript
to: [{
    email: 'snusoclock.cy@gmail.com', // CHANGE THIS
    name: 'Snus O\'Clock Orders'
}],
```

### Styling

All styles are in `index.html` using Tailwind CSS classes. You can:
- Change colors by updating class names
- Modify layout by adjusting grid classes
- Add animations in the `<style>` section

## How It Works

1. **index.html** - Frontend with 3 pages:
   - Home (brand selection)
   - Products (shopping cart)
   - Checkout (form + order submission)

2. **api-order.js** - Backend server that:
   - Receives order data
   - Sends email via Brevo or Resend
   - Returns success/error response

3. **Flow:**
   - User selects products → adds to cart
   - Fills checkout form
   - Form sends POST to `/api/order`
   - Server processes and sends email
   - User sees success message

## Testing

1. Start the server: `npm start`
2. Open `index.html` in browser
3. Add products to cart
4. Fill checkout form
5. Submit order
6. Check console for email sending status

## Deployment

For production, you can:
- Host `index.html` on any static hosting (Netlify, Vercel, GitHub Pages)
- Deploy `api-order.js` to a Node.js hosting service (Heroku, Render, Vercel Functions)
- Update the API endpoint in `index.html` to your production URL
