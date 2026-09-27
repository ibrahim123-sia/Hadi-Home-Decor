# HADI DECOR

> A full-stack MERN e-commerce platform for luxury home decor & lighting — chandeliers, fanuse, fancy tables, wall decor, and premium lighting.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)
![PayPal](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)

HADI DECOR is a production-style MERN e-commerce storefront and admin dashboard for a luxury home decor and lighting brand. Shoppers can browse collections, filter products, manage a cart, and check out with PayPal, while a role-protected admin panel handles products, orders, and users. Authentication is secured with JWT and email-based OTP verification, and product imagery is served through Cloudinary.

<p align="center">
  <img src="preview.png" alt="HADI DECOR preview" />
</p>

## ✨ Features

- **Storefront** — Home page with hero, featured collection, and new arrivals, plus dedicated collection pages.
- **Product browsing & filters** — Collection pages with a filter sidebar and product grid; individual product detail pages.
- **Authentication** — Registration with email OTP verification, JWT-based login, and OTP-driven forgot/reset password flow.
- **Cart & checkout** — Shopping cart, checkout flow, and order confirmation.
- **PayPal payments** — Client-side PayPal integration via `@paypal/react-paypal-js`.
- **Orders** — Customer order history ("My Orders") and detailed order tracking with status (Processing, Shipped, Delivered, Cancelled).
- **Admin dashboard** — Role-protected admin area for managing products (create, edit, list), orders, and users.
- **Image uploads** — Product images uploaded to Cloudinary via Multer (in-memory) and streamed with streamifier.
- **Transactional email** — OTP and password-reset emails sent through Nodemailer.
- **Newsletter** — Subscriber capture endpoint.
- **Security hardening** — Password hashing with bcrypt and rate limiting on OTP endpoints via express-rate-limit.
- **Support pages** — About, FAQs, Contact, and Features pages.

## 🛠️ Tech Stack

**Frontend**
- React 18 + Vite
- Redux Toolkit & React Redux
- React Router DOM v7
- Tailwind CSS
- Axios
- React Icons
- React Toastify & Sonner (notifications)
- `@paypal/react-paypal-js`

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JSON Web Tokens (jsonwebtoken)
- bcryptjs (password hashing)
- Cloudinary + Multer + streamifier (image uploads)
- Nodemailer (email / OTP)
- express-rate-limit
- CORS & dotenv

**Tooling**
- ESLint
- Nodemon
- PostCSS & Autoprefixer

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm
- A MongoDB database (local or Atlas)
- Cloudinary account (for image uploads)
- Gmail (or SMTP) credentials for OTP email
- PayPal developer credentials (for checkout)

### Installation

Clone the repository, then install dependencies in both the backend and frontend:

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Environment Variables

Copy the provided `.env.example` files and fill in your own values. **Never commit real secrets.**

**`backend/.env`** (see `backend/.env.example`):

```env
PORT=9000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
```

**`frontend/.env`** (see `frontend/.env.example`):

```env
VITE_BACKEND_URL=http://localhost:9000
```

> The frontend uses `VITE_BACKEND_URL` to point at the backend API. Set it to `http://localhost:9000` for local development.

### Running Locally

Start the backend (runs on **http://localhost:9000**):

```bash
cd backend
npm run dev      # nodemon, or: npm start
```

Optionally seed the database:

```bash
npm run seed
```

Start the frontend (Vite dev server on **http://localhost:5173**):

```bash
cd frontend
npm run dev
```

## 📁 Project Structure

```
Hadi-Home-Decor/
├── backend/
│   ├── config/          # DB connection
│   ├── middleware/      # Auth middleware (protect / admin)
│   ├── models/          # Mongoose schemas (User, Product, Order, Cart, Checkout, Subscriber)
│   ├── routes/          # API routes (users, products, cart, checkout, orders, upload, admin, subscriber)
│   ├── seeder.js        # Database seeder
│   └── server.js        # Express entry point (PORT 9000)
│
├── frontend/
│   ├── src/
│   │   ├── Pages/       # Home, Login, Register, Profile, Collection, Orders, Admin
│   │   ├── components/  # Layout, Product, Cart, Common, Admin
│   │   ├── redux/       # Redux Toolkit store & slices
│   │   ├── App.jsx      # Routes
│   │   └── main.jsx     # Entry point
│   └── index.html
│
└── preview.png          # README preview image
```

---

<p align="center">Built by <b>Syed Ibrahim Ali</b> — Full-Stack &amp; AI Engineer</p>
