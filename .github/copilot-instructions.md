# Copilot Instructions for Legal Platform Frontend

## Project Overview

This is a **React + Redux legal case management platform** connecting clients, lawyers, and admins. The app uses role-based routing, Redux Toolkit for state management, and real-time communication via Socket.io.

**Key Tech**: React 19, Redux Toolkit, React Router 7, Tailwind CSS, Vite, Axios, Socket.io-client

## Architecture Essentials

### Role-Based Routing Pattern
Routes are protected by role via `ProtectedRoute` component (`src/App.jsx`). Each role has dedicated pages:
- **Client**: Cases, documents, chat, AI assistant, profile
- **Lawyer**: Client management, case analysis, document review, PDF generation
- **Admin**: User CRUD, platform analytics, case oversight

Always wrap dashboard routes with `<Route element={<DashboardLayout />}/>` for consistent navbar/sidebar layout.

### Redux Store Structure (`src/store/index.js`)
Seven slices manage app state:
- `auth` - User login, token, registration (stored in localStorage)
- `cases` - Case CRUD operations
- `documents` - Document uploads, metadata
- `chat` - Message state
- `notifications` - User alerts
- `users` - User data (admin operations)
- `cashFlow` - Financial tracking

**Middleware note**: `serializableCheck: false` is configured to allow non-serializable Socket.io objects.

### Data Flow Pattern
1. Async thunks in slices use Axios to call `http://localhost:5000/api`
2. Success: store data in Redux + localStorage (for auth tokens/user)
3. Failure: capture error message in slice's `isError`/`message` state
4. Components consume via `useSelector(state => state.sliceName)`

Example pattern (from `authSlice.js`):
```javascript
export const login = createAsyncThunk("auth/login", async (credentials, thunkAPI) => {
  // API call → store token in localStorage
  localStorage.setItem("token", response.data.token);
  return response.data;
});
```

## Development Workflow

### Build & Run Commands
```bash
npm run dev        # Start Vite dev server (http://localhost:5173)
npm run build      # Production build
npm run lint       # ESLint check
npm run preview    # Preview production build
```

**Backend required**: Runs on `http://localhost:5000/api` (configure in slice files if changed)

### Testing Accounts (for local development)
- Client: `client@test.com / password123`
- Lawyer: `lawyer@test.com / password123`
- Admin: `admin@test.com / password123`

## Code Conventions

### Component Structure
- **Page components** (`src/pages/**/*.jsx`): Render full screens, consume Redux
- **Layout components** (`src/components/*.jsx`): Navbar, Sidebar, DashboardLayout
- Use `<Outlet />` in layout to render nested routes
- All styles use **Tailwind CSS** (no CSS modules or styled-components)

### Redux Slice Pattern
- Use `createAsyncThunk` for all async operations
- Include `isLoading`, `isSuccess`, `isError`, `message` in state
- Use `extraReducers` with `.addCase(thunk.fulfilled/.rejected)`
- Dispatch thunks from components via `useDispatch()`

### Naming Conventions
- Redux slices: `camelCase` names in store (`auth`, `cases`, not `authSlice`)
- Page folders match route segments: `pages/client/ClientCases.jsx` for `/client/cases`
- Components: PascalCase (`Navbar.jsx`, `DashboardLayout.jsx`)
- Thunks: `action/operation` format (`"auth/login"`, `"cases/fetchAll"`)

## Key Files Reference

| File/Directory | Purpose |
|---|---|
| `src/App.jsx` | Route definitions + ProtectedRoute logic |
| `src/store/index.js` | Redux store configuration |
| `src/store/slices/` | Redux state management (7 slices) |
| `src/components/DashboardLayout.jsx` | Protected route layout wrapper |
| `src/pages/{admin,client,lawyer}/` | Role-specific pages |
| `vite.config.js` | Vite build configuration |
| `package.json` | Dependencies + scripts |

## Integration Points

### Backend API
All calls use `axios` to `http://localhost:5000/api` with endpoints like:
- `/auth/login`, `/auth/register`
- `/cases`, `/cases/:id`
- `/documents`, `/users`, `/chat`

**Token handling**: Auth token stored in localStorage as `"token"`, passed in requests (typically via interceptor on backend)

### Real-time Communication
`socket.io-client` is imported but integration patterns are in slices/components (check `chatSlice.js` and chat page files for active usage)

### Styling
- **Tailwind CSS 4.1.17** for all styling
- No component-scoped CSS files
- Responsive: Use `lg:` breakpoint for sidebar offsets (e.g., `lg:ml-64`)

## Common Patterns

### Creating a New Page
1. Create file in `src/pages/{role}/ComponentName.jsx`
2. Import Redux slice actions via `useDispatch` + `useSelector`
3. Wrap route in `App.jsx` with `<ProtectedRoute allowedRoles={['role']} />`
4. Add sidebar link in `src/components/Sidebar.jsx`

### Adding a Redux Operation
1. Create thunk in relevant slice (`src/store/slices/sliceName.js`)
2. Add `extraReducers` for `.pending`, `.fulfilled`, `.rejected`
3. Dispatch from component: `dispatch(thunkName(payload))`
4. Access state: `const { isLoading, error, data } = useSelector(state => state.sliceName)`

### Handling Errors
Slices capture error messages in `message` field. Components check `isError` and display via UI (typically in dashboard pages).

## Important Notes

- **No test files** currently present; focus on manual testing with accounts above
- **Sidebar is collapsible** on mobile; check responsive behavior with Tailwind's `lg:` breakpoint
- **localStorage** stores auth tokens and user data; clear when testing logout
- **API base URL** hardcoded in each slice as `const API_URL = "http://localhost:5000/api"` (future refactor opportunity)
- **Socket.io** imported but check specific chat/notification components for active usage patterns
