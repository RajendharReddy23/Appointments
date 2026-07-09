# Prescripto - Hospital Management System

Prescripto is a complete, full-stack Hospital Management Web Application built on the **MERN (MongoDB, Express, React, Node.js)** stack. It contains three distinct panels: a Patient Frontend, an Admin Panel, and a Doctor Panel, supporting appointment booking, schedule management, stats tracking, and profile customization.

---

## 🚀 Key Features

### 1. Patient Frontend
* **Browse Doctors:** Filter doctors by specialty (General physician, Gynecologist, Dermatologist, Pediatrician, Neurologist, Gastroenterologist).
* **Appointment Booking:** View available slots and book appointments easily.
* **My Appointments:** Manage booked appointments (cancel or pay online).
* **Online Payment Integration:** Integrated with Razorpay for secure digital transactions.
* **User Profiles:** Patients can edit their personal details (image, phone number, address, date of birth).

### 2. Admin Panel
* **Dashboard Stats:** High-level overview of total doctors, total appointments, total patients, and recent bookings.
* **Add Doctor:** Create and register new doctors in the system.
* **Doctor List:** View registered doctors and toggle their availability status instantly.
* **Appointments List:** View and cancel patient appointments globally.

### 3. Doctor Panel
* **Dashboard Stats:** Tracks total earnings, patient count, appointment count, and showcases latest booking details.
* **Appointments:** View assigned appointments, mark them as completed, or cancel them directly.
* **Doctor Profile:** Edit doctor details (appointment fees, availability status, and address details).

---

## 🛠️ Technology Stack

* **Frontend:** React.js, Vite, TailwindCSS (for Patient frontend)
* **Admin / Doctor Panels:** React.js, Vite, Vanilla CSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas (Mongoose ODM)
* **Cloud Storage:** Cloudinary (for profile and doctor images)
* **Authentication:** JSON Web Tokens (JWT) & bcrypt hashing
* **Payment Gateway:** Razorpay API

---

## ⚙️ Project Structure

```text
Hospital_Management/
├── backend/          # Node.js + Express backend
├── admin/            # React + Vite Admin & Doctor Panel
└── frontend/         # React + Vite Patient Frontend
```

---

## 💾 Installation & Setup

### Prerequisites
* [Node.js](https://nodejs.org/) installed
* MongoDB Atlas Database connection URI
* Cloudinary credentials (for image uploads)
* Razorpay API keys (optional, for payment functions)

### Step 1: Clone and install dependencies
```bash
# Backend installation
cd backend
npm install

# Admin Panel installation
cd ../admin
npm install

# Patient Frontend installation
cd ../frontend
npm install
```

### Step 2: Configure Environment Variables

Create a `.env` file in the **backend** directory:
```env
MONGODB_URI='your-mongodb-atlas-connection-uri'
Cloud_name='your-cloudinary-cloud-name'
API_key='your-cloudinary-api-key'
API_secret='your-cloudinary-api-secret'
ADMIN_EMAIL='admin@prescripto.com'
ADMIN_PASSWORD='your-admin-password'
JWT_SECRET='your-jwt-signing-secret'
RAZORPAY_KEY_ID='your-razorpay-key-id'
RAZORPAY_KEY_SECRET='your-razorpay-key-secret'
CURRENCY='INR'
```

Create a `.env` file in the **admin** directory:
```env
VITE_BACKEND_URL='http://localhost:4000'
```

Create a `.env` file in the **frontend** directory:
```env
VITE_BACKEND_URL='http://localhost:4000'
```

---

## 🏃 Running the Application Locally

You will need three terminal instances to run all services:

1. **Start Backend Server:**
   ```bash
   cd backend
   npm run server
   ```
   *Runs on [http://localhost:4000](http://localhost:4000)*

2. **Start Admin & Doctor Portal:**
   ```bash
   cd admin
   npm run dev
   ```
   *Runs on [http://localhost:5174](http://localhost:5174)*

3. **Start Patient Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```
   *Runs on [http://localhost:5173](http://localhost:5173)*

---

## 🔑 Login Credentials

* **Admin Access:**
  * **Email:** `admin@prescripto.com`
  * **Password:** `qwerty123` (or as configured in backend `.env`)
* **Doctor Access:**
  * Created via the Admin panel under "Add Doctor".
  * Default testing password for generated doctors: `doctor123`
"# doc_appointment" 
"# Appointments" 
