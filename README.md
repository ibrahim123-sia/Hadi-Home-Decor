# 🏰 Hadi Decor - Luxury Home Decor & Lighting E-Commerce

**Hadi Decor** is a full-stack e-commerce web application built for Pakistan's premier luxury home decor and lighting brand. Featuring royal **Chandeliers (Jhomar - جھومر)**, antique **Fanuse (فانوس)** lanterns, Italian Carrara marble center tables, designer wall art/calligraphy mirrors, and ambient floor/table lamps with **PKR (Pakistani Rupees)** pricing.

---

## 🌟 Key Features

- **Luxury Modern UI**: Royal Obsidian Slate (`#0f141d`), Gold Gradient (`#c5a059`), glassmorphism panels, and smooth micro-animations.
- **Home Decor Categories**:
  - 👑 Chandeliers & Jhomar (فانوس و جھومر)
  - 🪞 Wall Decor & Calligraphy Mirrors
  - 🛋️ Fancy Tables (Italian Marble & Gold Nesting)
  - 💡 Luxury Lamps & Ambient Lighting
  - 🏺 Decorative Vases & Centerpiece Accents
- **Pakistani Currency Support**: Prices formatted in **PKR / Rs.** across all catalog grids, cart drawers, checkout, and admin pages.
- **Database Seeding**: Pre-loaded catalog utilizing real images from the `hadi` item collection.
- **Admin Dashboard**: Comprehensive user management, order processing, product CRUD with Cloudinary/local image upload support.
- **Customer Support & Policy Pages**: About Us, FAQs (fragile shipping & COD details), Contact Form, Features, and Order Tracking.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Redux Toolkit, React Router DOM v6, Tailwind CSS (Custom Gold & Slate theme), Sonner & React-Toastify.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose ORM), JWT Authentication, Bcrypt.js, Cloudinary API & Multer upload handling.
- **Database**: MongoDB Atlas (`HadiDecor` database).

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Connection URI
- npm or yarn

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Configure your environment variables in `backend/.env`:
```env
PORT=9000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

#### Seed Database:
To populate MongoDB with Hadi Decor sample products and the default admin user:
```bash
npm run seed
```

*Default Admin Credentials:*
- **Email**: `syedibrahimali1111@gmail.com`
- **Password**: `123456`

#### Run Backend Server:
```bash
npm run dev
```
Backend will start on `http://localhost:9000`.

---

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Configure your frontend environment variables in `frontend/.env`:
```env
VITE_BACKEND_URL=http://localhost:9000
```

#### Run Frontend Dev Server:
```bash
npm run dev
```
Frontend will start on `http://localhost:5173`.

---

## 📦 Project Structure

```
Hadi-Home-Decor/
├── backend/
│   ├── config/            # DB Connection & Configuration
│   ├── data/              # Product Seed Data (products.js)
│   ├── middleware/        # JWT Authentication & Admin Middleware
│   ├── models/            # Product, User, Order, Cart & Checkout Models
│   ├── routes/            # Express API Endpoint Routes
│   ├── seeder.js          # MongoDB Seeder Script
│   └── server.js          # Main Express App Server
├── frontend/
│   ├── public/
│   │   └── images/hadi/   # Hadi Decor Image Assets
│   ├── src/
│   │   ├── components/    # Navbar, Footer, Hero, Category & Product Components
│   │   ├── Pages/         # Home, Collection, Detail, Auth, Admin & Support Pages
│   │   ├── redux/         # Redux Slices (Auth, Cart, Products, Checkout)
│   │   └── utils/         # Price Formatting & Utilities
│   ├── index.html         # Google Fonts (Playfair Display, Plus Jakarta Sans)
│   └── tailwind.config.js # Luxury Gold & Obsidian Palette Tokens
└── README.md
```

---

## 🇵🇰 Delivery & Payment Notes
- **Free Shipping**: Orders over PKR 25,000 across Pakistan.
- **Fragile Shipping**: All glass, mirror, and marble items are shipped in custom cushioned wooden crates.
- **Cash on Delivery (COD)**: Supported nationwide.

---

## 📄 License
© {new Date().getFullYear()} **Hadi Decor Pakistan**. All Rights Reserved.