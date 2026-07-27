# Hadi Decor - Backend API

Node.js / Express.js REST API for Hadi Decor luxury home decor and lighting store in Pakistan.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment in `.env`:
   ```env
   PORT=9000
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/HadiDecor
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

3. Seed sample data:
   ```bash
   npm run seed
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

## Key Endpoints
- `GET /api/products`: Filter products by category, collection, price range (PKR).
- `GET /api/products/new-arrivals`: Latest 8 products.
- `GET /api/products/best-seller`: Top rated item.
- `POST /api/users/register`: User registration with OTP.
- `POST /api/users/login`: JWT login.
- `POST /api/checkout`: Checkout creation & order placement.
- `GET /api/admin/products`: Admin product management.
