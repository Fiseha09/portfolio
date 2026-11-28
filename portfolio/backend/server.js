require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Configure Nodemailer Transporter
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // use SSL
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

console.log('📧 Email configured for:', process.env.EMAIL_USER);

// Routes
app.get('/', (req, res) => {
  res.send('AlgoMage API is running...');
});

// POST /api/contact - Send email notification
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // Prepare Email Notification
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER,
    subject: `📩 New Portfolio Contact from ${name}`,
    html: `
      <h2>New Contact Message Received</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <div style="background: #f4f4f4; padding: 15px; border-radius: 6px; margin: 10px 0;">
        ${message.replace(/\n/g, '<br>')}
      </div>
      <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;">
      <p style="color: #666; font-size: 14px;">
        Reply directly to <strong>${email}</strong> to respond to this message.
      </p>
    `,
    replyTo: email  // Allows you to reply directly to the sender
  };

  // Send Email
  transporter.sendMail(mailOptions, (mailErr, info) => {
    if (mailErr) {
      console.error('❌ Email failed:', mailErr.message);
      return res.status(500).json({ 
        error: 'Failed to send email',
        details: mailErr.message 
      });
    }

    console.log('✅ Email sent successfully:', info.response);
    console.log(`   From: ${name} (${email})`);
    
    res.status(200).json({
      success: true,
      message: 'Message sent successfully!'
    });
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});