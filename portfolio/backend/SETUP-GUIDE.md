# Portfolio Contact Form Email Setup Guide

## 🎯 Quick Setup Steps

### 1. Install Dependencies
```powershell
cd backend
npm install
```

### 2. Configure Gmail App Password

**Important:** Google requires an "App Password" for nodemailer, not your regular Gmail password.

#### Steps to Get Gmail App Password:

1. **Enable 2-Step Verification:**
   - Go to https://myaccount.google.com/security
   - Click "2-Step Verification" and enable it
   - Follow the setup process

2. **Generate App Password:**
   - Go to https://myaccount.google.com/apppasswords
   - Sign in if prompted
   - Under "Select app", choose "Mail"
   - Under "Select device", choose "Other" and type "Portfolio Backend"
   - Click "Generate"
   - Copy the **16-character password** (no spaces)

### 3. Update .env File

Open `backend\.env` and replace with your actual values:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=algomage_db

# Replace with your actual Gmail and App Password
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop
NOTIFICATION_EMAIL=your_email@gmail.com
```

**Example:**
```env
EMAIL_USER=fiseha@gmail.com
EMAIL_PASS=abcdefghijklmnop
NOTIFICATION_EMAIL=fiseha@gmail.com
```

### 4. Test Email Configuration

Before starting the full server, test just the email:

```powershell
node test-email.js
```

You should see: `✅ Email Sent Successfully`

### 5. Start Your Backend Server

```powershell
npm start
```

or for development with auto-reload:

```powershell
npm run dev
```

### 6. Test the Contact Form

1. Open your portfolio in a browser
2. Navigate to the Contact section
3. Fill out the form
4. Submit
5. Check your email inbox for the notification

---

## 🔧 Troubleshooting

### "Invalid login: 535-5.7.8 Username and Password not accepted"
- You're using your regular password instead of an App Password
- Generate an App Password (see step 2 above)

### "nodemailer is not defined" or "Cannot find module 'nodemailer'"
- Run `npm install` in the backend directory

### "Unable to connect to the backend server"
- Make sure the backend is running: `npm start`
- Check that PORT is 5000 in .env
- Verify the frontend API_URL in script.js is `http://localhost:5000/api/contact`

### Database Connection Errors (Optional)
If you don't need to store messages in a database, you can simplify:
- The email will still send
- Messages just won't be saved
- Comment out the MySQL code in server.js if needed

---

## 📧 How It Works

1. User fills contact form on your portfolio
2. Frontend sends data to `POST /api/contact`
3. Backend saves to MySQL database (optional)
4. Backend sends you an email notification via Gmail
5. You receive the message in your inbox

---

## ✅ Quick Test Checklist

- [ ] `npm install` completed
- [ ] 2-Step Verification enabled on Gmail
- [ ] App Password generated
- [ ] .env file updated with real credentials
- [ ] `node test-email.js` succeeds
- [ ] Backend server running (`npm start`)
- [ ] Contact form submission works
- [ ] Email received in inbox

---

## 🚀 Next Steps After Setup

**For Production (when deploying):**
- Never commit .env to git (already in .gitignore)
- Use environment variables on your hosting platform
- Consider using a dedicated email service (SendGrid, Mailgun) for higher volume

**Security Notes:**
- Keep your App Password secret
- Don't share .env file
- .gitignore already protects .env from being committed
