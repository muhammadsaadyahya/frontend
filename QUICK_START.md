# 🚀 Quick Start Guide - Legal Platform

## Step-by-Step Installation

### 1️⃣ Install Dependencies

Open PowerShell in the frontend2 directory and run:

```powershell
npm install
```

This will install all required packages including:

- @reduxjs/toolkit (Redux state management)
- react-redux (React bindings for Redux)
- axios (HTTP client)
- socket.io-client (Real-time communication)
- react-router-dom (Routing)
- lucide-react (Icons)
- tailwindcss (Styling)

### 2️⃣ Start Backend Server

In a separate PowerShell window:

```powershell
cd Backend
npm start
```

**Backend should run on:** `http://localhost:5000`

### 3️⃣ Start Frontend Development Server

In the frontend2 directory:

```powershell
npm run dev
```

**Frontend will run on:** `http://localhost:5173`

### 4️⃣ Access the Application

Open your browser and navigate to: `http://localhost:5173`

## 📋 Test Accounts

Create these accounts through the signup page:

| Role   | Email           | Password    |
| ------ | --------------- | ----------- |
| Client | client@test.com | password123 |
| Lawyer | lawyer@test.com | password123 |
| Admin  | admin@test.com  | password123 |

## 🎯 Key Features to Test

### As Client:

1. ✅ Login and view dashboard
2. ✅ Create a new case
3. ✅ Upload documents
4. ✅ Chat with lawyer (if assigned)
5. ✅ Use AI assistant
6. ✅ Check notifications

### As Lawyer:

1. ✅ View all assigned cases
2. ✅ Manage client list
3. ✅ Analyze documents with AI
4. ✅ Chat with clients
5. ✅ Generate PDF reports
6. ✅ Update case status

### As Admin:

1. ✅ View platform analytics
2. ✅ Manage users (CRUD)
3. ✅ Monitor all cases
4. ✅ View user statistics
5. ✅ Access admin dashboard

## 🛠️ Project Structure Overview

```
frontend2/
├── src/
│   ├── store/              # Redux store & slices
│   ├── components/         # Reusable components
│   ├── pages/              # All page components
│   │   ├── admin/          # Admin pages (3 files)
│   │   ├── client/         # Client pages (6 files)
│   │   ├── lawyer/         # Lawyer pages (7 files)
│   │   └── auth/           # Login & Signup
│   ├── App.jsx             # Routes configuration
│   └── main.jsx            # Entry point with Redux Provider
└── package.json            # Dependencies
```

## ✅ What's Included

### Redux Slices (7 total):

- ✅ authSlice - Authentication & user session
- ✅ caseSlice - Case management
- ✅ documentSlice - Document handling
- ✅ chatSlice - Real-time messaging
- ✅ notificationSlice - Notifications
- ✅ userSlice - User management
- ✅ cashFlowSlice - Financial transactions

### Pages Created (30+ pages):

- ✅ Landing Page (with all sections)
- ✅ Login & Signup (with role selection)
- ✅ Profile & Notifications
- ✅ Client Dashboard & Features (6 pages)
- ✅ Lawyer Dashboard & Features (7 pages)
- ✅ Admin Dashboard & Features (3 pages)

### Components:

- ✅ Navbar (with notifications)
- ✅ Sidebar (role-based navigation)
- ✅ DashboardLayout (wrapper)
- ✅ ProtectedRoute (role-based access control)

## 🔧 Troubleshooting

### Issue: Dependencies not installed

**Solution:**

```powershell
npm install @reduxjs/toolkit react-redux
```

### Issue: Backend not running

**Solution:**

```powershell
cd Backend
npm start
```

### Issue: Port 5173 already in use

**Solution:**

```powershell
# Kill the process or use a different port
npm run dev -- --port 5174
```

### Issue: MongoDB not connected

**Solution:**

- Start MongoDB service
- Check connection string in Backend/.env
- Default: `mongodb://localhost:27017/legalplatform`

### Issue: Socket.io not connecting

**Solution:**

- Ensure backend Socket.io is configured on port 5000
- Check browser console for connection errors
- Verify CORS settings in backend

## 📚 API Configuration

The frontend is configured to connect to:

- **Backend API**: `http://localhost:5000/api`
- **Socket.io**: `http://localhost:5000`

To change these, update the axios baseURL in your Redux slices.

## 🎨 Styling

All pages are styled with Tailwind CSS:

- Responsive design (mobile, tablet, desktop)
- Custom color scheme (indigo/purple/blue)
- Hover effects and transitions
- Form validation styles

## 📝 Next Steps

1. Test all features across different roles
2. Customize styling if needed
3. Add more AI features (optional)
4. Deploy to production (Vercel, Netlify, etc.)
5. Configure environment variables for production

## 🚀 Build for Production

When ready to deploy:

```powershell
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review Backend API endpoints
- Check browser console for errors
- Verify all dependencies are installed

---

**Happy Coding! 🎉**
