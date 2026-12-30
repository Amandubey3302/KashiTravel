# Make You Kashi Trip (MYKT) — Full-Stack MERN Platform

A production-ready, full-stack MERN (MongoDB, Express, React, Node.js) web application designed for spiritual pilgrimage tours in Kashi (Varanasi), Ayodhya, Prayagraj, Vindhyachal, Chitrakoot, Ujjain, and other sacred Sanatan Dharma circuits.

---

## 🗂️ Project Directory Structure

```plaintext
kashi/
├── backend/
│   ├── config/db.js                 # MongoDB connection logic
│   ├── controllers/                 # Auth, Packages, Bookings, Inquiries, Reviews
│   ├── middleware/                  # JWT auth guard, Global error handler
│   ├── models/                      # Admin, Package, Booking, Inquiry, Review
│   ├── routes/                      # Express route endpoints
│   ├── .env                         # Server environment configuration
│   ├── seedAdmin.js                 # Creates or updates the admin from environment values
│   ├── seedPackages.js              # Seeds 15 authentic spiritual packages
│   ├── seedReviews.js               # Seeds verified pilgrim testimonials
│   └── server.js                    # Express HTTP server entrypoint
│
└── frontend/
    ├── public/
    │   └── images/                  # Real local spiritual HD images
    ├── src/
    │   ├── api/client.js            # Axios client with JWT interceptor
    │   ├── components/common/       # Navbar, Footer, PackageCard, WhatsAppButton, etc.
    │   ├── components/admin/        # AdminLayout, ProtectedRoute
    │   ├── context/AuthContext.jsx  # Admin authentication state provider
    │   ├── pages/public/            # Home, Packages, PackageDetail, Experiences, Guide, About, Contact
    │   ├── pages/admin/             # AdminLogin, Dashboard, Packages, Bookings, Inquiries, Reviews
    │   ├── utils/imageHelper.js     # Destination-based image resolver
    │   ├── App.jsx                  # Main router setup
    │   └── index.css                # Tailwind CSS & custom styling
    ├── tailwind.config.js           # Spiritual color palette (Maroon, Gold, Saffron, Cream)
    └── vite.config.js               # Vite build configuration
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18+ or v20+ (Tested on Node v24)
- **MongoDB**: Local MongoDB instance running on `mongodb://127.0.0.1:27017`

---

### 2. Backend Setup & Run

Open a terminal in `backend/`:
```bash
cd backend

# Install dependencies (if not already installed)
npm install

# Start development server:
npm run dev
```
- Development uses local MongoDB at `mongodb://127.0.0.1:27017/makeyoukashitrip` by default. Use `DEV_MONGO_URI` to point development at another database.
- If the local catalogue is empty, set `MONGO_URI` to your development database before running `npm run seed:packages`.
- **Backend API URL**: `http://localhost:5000`
- **Health Check**: `http://localhost:5000/api/health`

---

### 3. Frontend Setup & Run

Open a second terminal in `frontend/`:
```bash
cd frontend

# Install dependencies (if not already installed)
npm install

# Start Vite development server:
npm run dev
```
- **Public Website URL**: `http://localhost:5173`

---

### Public page metadata in production builds

Package cards and itineraries load from the backend API at runtime. The frontend uses `/api` by default, and Vite forwards it to the local backend in dev and preview.

Set `PACKAGE_SEO_API_URL` to the catalogue API base, including `/api`, to generate package detail metadata and sitemap entries during the frontend build. With the default `/api` runtime configuration, a plain `npm run build` works with the backend stopped. See the [publishing guide](docs/seo/blog-publishing-guide.md) for hosting existing and newly added package URLs.

## 🔐 Admin Access

The admin portal is **hidden from the public website navigation** and can only be accessed by manually typing the URL:

- **Admin Login URL**: `http://localhost:5173/admin/login`
- Set `JWT_SECRET` to a random value of at least 32 characters, and set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`. Then run `npm run seed:admin` from `backend/`. Use a unique admin password with at least 12 characters. The seed script does not print it.

Once authenticated, you will be redirected to `http://localhost:5173/admin/dashboard` where you can:
1. **View Real-Time Metrics**: Total Bookings, Pending Requests, Confirmed Yatras, Active Packages, Inquiries count, and Total Revenue.
2. **Manage Bookings**: Update status (Pending → Confirmed / Cancelled / Completed), inspect guest details, and **Delete bookings** with instant UI reactivity.
3. **Manage Packages**: Add new packages with full day-wise itineraries, destinations, and pricing tiers (`budget`, `standard`, `premium`) that immediately reflect on the public website.
4. **Manage Inquiries / Leads**: View devotee messages and mark them as Contacted or Resolved.
5. **Manage Reviews**: Approve or hide pilgrim testimonials displayed on the homepage.

---

## 📱 WhatsApp Integration
- A floating WhatsApp button is active on **all pages** (Public and Admin).
- **Official Number**: `+91 63911 23302` (`63911 23302`)
- **Direct Link**: `https://wa.me/63911 23302?text=Namaste%20Make%20You%20Kashi%20Trip,%20I%20want%20to%20inquire%20about%20a%20tour%20package.`

---

## 🛡️ Form Validations & Security
- **Email**: Strict format validation using RFC regex.
- **Phone**: Exactly 10 digits (`^[0-9]{10}$`), digits only.
- **Travel Dates**:
  - `travelDateFrom`: Past dates are strictly blocked on both frontend date picker (`min=today`) and backend controller.
  - `travelDateTo`: Must be greater than or equal to `travelDateFrom`.
- **JWT Protection**: All admin endpoints (`/api/admin/me`, `/api/admin/stats`, `/api/packages` POST/PUT/DELETE, `/api/bookings` GET/PUT/DELETE, `/api/inquiries` GET/PUT/DELETE) require a valid `Bearer` token.

