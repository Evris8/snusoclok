// Simple Node.js server for order processing
// Run with: node api-order.js

const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// CHANGE THIS: Update your email service configuration
const EMAIL_CONFIG = {
    // Option 1: Brevo (requires domain verification)
    brevo: {
        apiKey: process.env.BREVO_API_KEY || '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',
        endpoint: 'https://api.brevo.com/v3/smtp/email',
        sender: {
            name: 'Snus O\'Clock',
            email: 'snusoclock.cy@gmail.com'
        }
    },
    
    // Option 2: Resend (easier, no domain verification needed)
    resend: {
        apiKey: 'your-resend-api-key-here',
        endpoint: 'https://api.resend.com/emails',
        sender: 'onboarding@resend.dev'
    }
};

app.post('/api/order', async (req, res) => {
    try {
        const { customer, order, totalPrice } = req.body;
        
        console.log('New order received:', { customer, order, totalPrice });
        
        // Generate email content
        const orderItems = order.map((item, index) => 
            `${index + 1}. ${item.name} - ${item.flavor} (${item.strength}) - €${item.price}`
        ).join('\n');

        const emailHtml = `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #fbbf24;">New Order Received!</h2>
                
                <h3 style="color: #333;">Customer Information:</h3>
                <p><strong>Name:</strong> ${customer.name} ${customer.surname}</p>
                <p><strong>Email:</strong> ${customer.email}</p>
                <p><strong>Phone:</strong> ${customer.phone}</p>
                <p><strong>Address:</strong> ${customer.address}</p>
                
                <h3 style="color: #333;">Order Details:</h3>
                <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">
                    ${order.map((item, index) => `
                        <div style="margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid #ddd;">
                            <strong>${index + 1}. ${item.name}</strong><br>
                            <small>Flavor: ${item.flavor} | Strength: ${item.strength}</small><br>
                            <strong>Price: €${item.price}</strong>
                        </div>
                    `).join('')}
                </div>
                
                <div style="margin-top: 20px; padding: 15px; background-color: #fbbf24; color: #333; border-radius: 5px; text-align: center;">
                    <h3>Total Price: €${totalPrice}</h3>
                </div>
                
                <p style="margin-top: 20px; color: #666; font-size: 12px;">
                    Order Date: ${new Date().toLocaleString()}
                </p>
            </div>
        `;

        // CHANGE THIS: Choose your email service
        await sendEmailWithBrevo(emailHtml, customer, totalPrice);
        // OR: await sendEmailWithResend(emailHtml, customer, totalPrice);
        
        console.log('Email sent successfully');
        res.json({ message: 'Order placed successfully' });
        
    } catch (error) {
        console.error('Error processing order:', error);
        res.status(500).json({ error: 'Failed to place order' });
    }
});

// Brevo email function
async function sendEmailWithBrevo(emailHtml, customer, totalPrice) {
    const { brevo } = EMAIL_CONFIG;
    
    const emailData = {
        sender: brevo.sender,
        to: [{
            email: 'snusoclock.cy@gmail.com',
            name: 'Snus O\'Clock Orders'
        }],
        bcc: [{
            email: customer.email,
            name: `${customer.name} ${customer.surname}`
        }],
        subject: `New Order - ${customer.name} ${customer.surname} - €${totalPrice}`,
        htmlContent: emailHtml
    };

    console.log('Sending email with Brevo:', JSON.stringify(emailData, null, 2));

    const response = await axios.post(brevo.endpoint, emailData, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'api-key': brevo.apiKey
        }
    });

    console.log('Brevo response:', response.data);
    return response.data;
}

// Resend email function (alternative)
async function sendEmailWithResend(emailHtml, customer, totalPrice) {
    const { resend } = EMAIL_CONFIG;
    
    const emailData = {
        from: resend.sender,
        to: ['snusoclock.cy@gmail.com'],
        subject: `New Order - ${customer.name} ${customer.surname} - €${totalPrice}`,
        html: emailHtml
    };

    console.log('Sending email with Resend:', JSON.stringify(emailData, null, 2));

    const response = await axios.post(resend.endpoint, emailData, {
        headers: {
            'Authorization': `Bearer ${resend.apiKey}`,
            'Content-Type': 'application/json'
        }
    });

    console.log('Resend response:', response.data);
    return response.data;
}

// Simple test endpoint
app.get('/test', (req, res) => {
    res.json({ message: 'Server is running!' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Test endpoint: http://localhost:3001/test');
    console.log('Order endpoint: http://localhost:3001/api/order');
});
