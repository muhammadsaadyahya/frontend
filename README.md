# Legal Platform - Web Programming Project

A comprehensive legal management platform built with React, Redux Toolkit, and Node.js. This platform connects clients with lawyers for efficient case management, document handling, and AI-powered legal assistance.

## 🚀 Features

### For Clients

- **Dashboard**: Overview of cases, documents, and AI recommendations
- **Case Management**: Create, view, and track legal cases with milestones and timelines
- **Document Management**: Upload documents with AI-powered analysis and summarization
- **Real-time Chat**: Direct messaging with assigned lawyers
- **AI Legal Assistant**: Get instant legal guidance powered by AI

### For Lawyers

- **Dashboard**: Manage multiple client cases and access AI tools
- **Case Management**: View and update client cases with deadlines
- **Client Management**: Access client information and communication history
- **Document Analysis**: Review and analyze legal documents with AI assistance
- **PDF Generation**: Create professional legal documents

### For Admins

- **Dashboard**: Platform-wide analytics and user statistics
- **User Management**: CRUD operations for users (clients, lawyers, admins)
- **Case Oversight**: Monitor all cases across the platform

### General Features

- ✅ Role-based authentication (Client, Lawyer, Admin)
- ✅ Responsive design for all devices
- ✅ Real-time notifications
- ✅ Profile management with avatar upload
- ✅ Search and filter functionality
- ✅ Google Maps integration on contact page
- ✅ Social media links
- ✅ Team member bios

## 🛠️ Tech Stack

### Frontend

- **React** 19.2.0 - UI library
- **Redux Toolkit** - State management
- **React Router DOM** 7.10.1 - Routing
- **Tailwind CSS** 4.1.17 - Styling
- **Axios** 1.13.2 - HTTP client
- **Socket.io-client** 4.8.1 - Real-time communication
- **Lucide React** 0.556.0 - Icons
- **Vite** 7.2.4 - Build tool

### Backend

- **Node.js** with Express
- **MongoDB** - Database
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **Multer** - File uploads

## 📁 Project Structure

```
frontend2/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, fonts, etc.
│   ├── components/        # Reusable components
│   │   ├── DashboardLayout.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   ├── pages/             # Page components
│   │   ├── admin/         # Admin-specific pages
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminUsers.jsx
│   │   │   └── AdminCases.jsx
│   │   ├── auth/          # Authentication pages
│   │   │   ├── Login.jsx
│   │   │   └── SignUp.jsx
│   │   ├── client/        # Client-specific pages
│   │   │   ├── ClientDashboard.jsx
│   │   │   ├── ClientCases.jsx
│   │   │   ├── ClientCaseDetails.jsx
│   │   │   ├── ClientDocuments.jsx
│   │   │   ├── ClientChat.jsx
│   │   │   └── ClientAIAssistant.jsx
│   │   ├── lawyer/        # Lawyer-specific pages
│   │   │   ├── LawyerDashboard.jsx
│   │   │   ├── LawyerCases.jsx
│   │   │   ├── LawyerCaseDetails.jsx
│   │   │   ├── LawyerDocuments.jsx
│   │   │   ├── LawyerClients.jsx
│   │   │   ├── LawyerChat.jsx
│   │   │   └── LawyerAIAssistant.jsx
│   │   ├── LandingPage.jsx
│   │   ├── Profile.jsx
│   │   └── Notifications.jsx
│   ├── store/             # Redux store
│   │   ├── index.js       # Store configuration
│   │   └── slices/        # Redux slices
│   │       ├── authSlice.js
│   │       ├── caseSlice.js
│   │       ├── documentSlice.js
│   │       ├── chatSlice.js
│   │       ├── notificationSlice.js
│   │       ├── userSlice.js
│   │       └── cashFlowSlice.js
│   ├── App.jsx            # Main app with routes
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (running on default port)
- Backend server running on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**

   ```powershell
   cd frontend2
   ```

2. **Install dependencies:**

   ```powershell
   npm install
   ```

3. **Install additional required packages (if not already in package.json):**

   ```powershell
   npm install @reduxjs/toolkit react-redux axios socket.io-client
   ```

4. **Start development server:**

   ```powershell
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173`

### Backend Setup

1. **Navigate to backend directory:**

   ```powershell
   cd Backend
   ```

2. **Install dependencies:**

   ```powershell
   npm install
   ```

3. **Create `.env` file with the following:**

   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/legalplatform
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Start backend server:**
   ```powershell
   npm start
   ```

## 🔑 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/update` - Update user profile

### Cases

- `GET /api/cases` - Get all cases
- `GET /api/cases/:id` - Get case by ID
- `POST /api/cases` - Create new case
- `PUT /api/cases/:id` - Update case
- `DELETE /api/cases/:id` - Delete case
- `POST /api/cases/:id/milestones` - Add milestone
- `PUT /api/cases/:id/assign` - Assign lawyer

### Documents

- `GET /api/documents` - Get all documents
- `POST /api/documents/upload` - Upload document
- `DELETE /api/documents/:id` - Delete document

### AI Features

- `POST /api/ai/ask-document` - Ask questions about documents
- `GET /api/ai/summarize/:id` - Get document summary
- `POST /api/ai/chat` - Chat with AI assistant
- `POST /api/ai/predict` - Get case prediction

### Chat

- `GET /api/chat/:chatId` - Get chat messages
- `POST /api/chat/send` - Send message
- Socket events: `join`, `message`, `typing`

### Notifications

- `GET /api/notifications` - Get all notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

### Users (Admin only)

- `GET /api/users` - Get all users
- `GET /api/users/lawyers` - Get all lawyers
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Cash Flow

- `GET /api/cashflow` - Get transactions
- `POST /api/cashflow` - Create transaction

## 👤 Default User Roles

### Test Accounts (create these via signup)

- **Client**: `client@test.com` / `password123`
- **Lawyer**: `lawyer@test.com` / `password123`
- **Admin**: `admin@test.com` / `password123`

## 🎨 Styling

This project uses Tailwind CSS for styling:

- Responsive design (mobile-first)
- Custom color scheme (indigo, purple, blue)
- Dark mode support (optional)
- Utility-first approach

## 🔄 State Management

Redux Toolkit slices:

- **authSlice**: Authentication state (user, token)
- **caseSlice**: Case management
- **documentSlice**: Document handling
- **chatSlice**: Real-time messaging
- **notificationSlice**: Notifications
- **userSlice**: User management
- **cashFlowSlice**: Financial transactions

## 📱 Responsive Design

Breakpoints:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🚨 Important Notes

1. **Backend Required**: This frontend requires the backend server to be running on `http://localhost:5000`
2. **MongoDB**: Ensure MongoDB is running before starting the backend
3. **Socket.io**: Real-time features require Socket.io connection
4. **File Uploads**: Configure Multer in backend for document uploads
5. **API Keys**: Some AI features may require API keys (configure in backend)

## 🐛 Troubleshooting

### Common Issues

**CORS Errors:**

- Ensure backend has CORS enabled for `http://localhost:5173`

**Socket.io Connection Failed:**

- Check backend Socket.io configuration
- Verify port 5000 is not blocked

**Redux State Not Persisting:**

- Auth state is saved to localStorage
- Clear browser cache if issues persist

**File Upload Fails:**

- Check Multer configuration in backend
- Verify `uploads/` directory exists

## 📄 License

This project is created for educational purposes as part of a Web Programming course.

---

**Built with ❤️ using React + Redux Toolkit**
