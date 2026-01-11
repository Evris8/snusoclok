# Snus O'Clock - Vercel Serverless Deployment

Now your snus shop works without a separate server! Everything runs on Vercel.

## Files for Vercel Deployment

- **index.html** - Your frontend (unchanged)
- **api/order.js** - Serverless function for email sending
- **vercel.json** - Vercel configuration
- **package.json** - Dependencies for serverless functions

## How It Works

Instead of a separate Node.js server, the email API runs as a Vercel serverless function:
- Frontend calls `/api/order` 
- Vercel runs `api/order.js` on demand
- No server needed - scales automatically

## Deployment Steps

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Deploy to Vercel
```bash
# From your project directory
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name? snusoclock
# - Directory? . (current)
# - Override settings? No
```

### 3. Add Custom Domain
In Vercel dashboard:
1. Go to Project Settings → Domains
2. Add your domain (e.g., snusoclock.com)
3. Follow DNS instructions

### 4. Set Environment Variables
In Vercel dashboard:
1. Project Settings → Environment Variables
2. Add:
   - `BREVO_API_KEY` = your Brevo API key
   - `RESEND_API_KEY` = your Resend API key (optional)

## Local Development

```bash
# Install dependencies
npm install

# Run locally (simulates Vercel environment)
npm run dev

# Open http://localhost:3000
```

## Email Configuration

In `api/order.js`, choose your email service:

**Option 1: Brevo (current)**
```javascript
await sendEmailWithBrevo(emailHtml, customer, totalPrice);
```

**Option 2: Resend (easier)**
1. Sign up at https://resend.com
2. Get API key
3. Add to Vercel environment variables
4. Change to:
```javascript
await sendEmailWithResend(emailHtml, customer, totalPrice);
```

## Benefits of Serverless

✅ **No server management** - Vercel handles everything
✅ **Auto-scaling** - Handles traffic spikes
✅ **Free tier** - Generous limits for small shops
✅ **Global CDN** - Fast loading worldwide
✅ **HTTPS** - Automatic SSL certificates
✅ **Custom domains** - Easy domain setup

## File Structure

```
snusoclock/
├── index.html          # Frontend
├── api/
│   └── order.js        # Serverless function
├── vercel.json         # Vercel config
├── package.json        # Dependencies
└── README-VERCEL.md   # This file
```

## Testing After Deployment

1. Visit your domain
2. Add products to cart
3. Fill checkout form
4. Submit order
5. Check email delivery

## Troubleshooting

**Email not working?**
- Check environment variables in Vercel dashboard
- Verify email service API keys
- Check Vercel function logs

**Domain not working?**
- Wait for DNS propagation (up to 48 hours)
- Verify DNS records match Vercel instructions
- Check domain registrar settings

**Function not found?**
- Ensure `vercel.json` is correct
- Check file structure matches above
- Verify `api/` folder exists

That's it! Your shop is now serverless and ready for production.
