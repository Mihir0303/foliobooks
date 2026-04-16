# 📚 FolioBooks — Online Bookstore

A full-stack bookstore app with React frontend and Node.js/Express backend using **MongoDB**.

---

## 🗂️ Project Structure

```
bookstore/
├── frontend/          # React app
│   ├── src/
│   │   ├── pages/     # Login, Register, Home, Books, Cart, BookDetail
│   │   ├── components/ # Navbar, Footer, BookCard
│   │   ├── context/   # AuthContext (local/demo), CartContext (backend)
│   │   └── utils/api.js
│   └── .env.example
├── backend/           # Express API
│   ├── config/db.js   # MongoDB connection
│   ├── models/        # User.js, Cart.js (Mongoose)
│   ├── routes/        # auth.js, books.js, cart.js
│   ├── middleware/auth.js
│   └── .env.example
```

---

## ⚡ How Auth Works (Demo Mode)

- **Login & Register are fully local** — accounts are saved in `localStorage` in the browser. No backend call is made for auth.
- A pre-seeded **demo account** is always available:
  - Email: `demo@foliobooks.com`
  - Password: `demo123`
- You can also register any email/password — it's saved locally in the browser.
- **Cart** is still saved to the backend (MongoDB) per `userId`, so cart data persists across devices if the backend is running.

---

## 🚀 Backend Setup (Node.js + MongoDB)

### What you need in MongoDB

You need **one MongoDB database** (`bookstore`) with **two collections**:

| Collection | What's stored |
|------------|---------------|
| `users`    | User accounts (userId, name, email, hashed password, avatar) |
| `carts`    | Cart items per user (userId, items array with bookId/qty/price) |

> ℹ️ **Mongoose auto-creates these collections** on first write — you don't need to create them manually.

### MongoDB Atlas (recommended for Render deployment)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) → create a free cluster
2. Create a database user with read/write access
3. Allow network access from anywhere (`0.0.0.0/0`) or Render's IPs
4. Copy your connection string: `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/bookstore`

### Local MongoDB

```bash
# Install MongoDB locally, then:
mongod --dbpath /your/data/path
# Connection string: mongodb://localhost:27017/bookstore
```

### Backend environment variables

Copy `backend/.env.example` to `backend/.env` and fill in:

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/bookstore
FRONTEND_URL=http://localhost:3000
```

### Run backend locally

```bash
cd backend
npm install
npm run dev
```

---

## 🌐 Deploy Backend to Render

1. Push the `backend/` folder to a GitHub repo
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your repo, set:
   - **Build command**: `npm install`
   - **Start command**: `node server.js`
4. Add environment variables in Render dashboard:
   - `MONGODB_URI` → your Atlas connection string
   - `JWT_SECRET` → any random secret string
   - `FRONTEND_URL` → your frontend URL (Vercel/Netlify/etc.)
5. After deploy, copy your Render URL (e.g. `https://bookstore-api-xxxx.onrender.com`)

---

## 💻 Frontend Setup

### Environment variable

Copy `frontend/.env.example` to `frontend/.env`:

```env
# Local development:
REACT_APP_API_URL=http://localhost:5000/api

# Production (your Render backend URL):
# REACT_APP_API_URL=https://your-bookstore-backend.onrender.com/api
```

> ⚠️ After changing `.env`, restart the dev server (`npm start`).

### Run frontend locally

```bash
cd frontend
npm install
npm start
```

---

## 🛒 Cart Flow

1. User logs in (local/demo — no backend call)
2. When user adds a book → frontend calls `POST /api/cart/add` with the demo token in Authorization header
3. Backend verifies the token (supports both demo and real JWT formats)
4. Cart is saved to MongoDB under that `userId`
5. On next login with same account, cart is restored from MongoDB

---

## 📦 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | No | Health check |
| POST | `/api/auth/register` | No | Register (not used in demo mode) |
| POST | `/api/auth/login` | No | Login (not used in demo mode) |
| GET | `/api/books` | No | List books (filter/search/sort) |
| GET | `/api/books/featured` | No | Featured books |
| GET | `/api/books/:id` | No | Single book + related |
| GET | `/api/cart` | ✅ | Get cart |
| POST | `/api/cart/add` | ✅ | Add item |
| PUT | `/api/cart/update` | ✅ | Update quantity |
| DELETE | `/api/cart/remove/:id` | ✅ | Remove item |
| DELETE | `/api/cart/clear` | ✅ | Clear cart |
| POST | `/api/cart/checkout` | ✅ | Checkout (clears cart) |
