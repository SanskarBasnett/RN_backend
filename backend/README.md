# Express + MongoDB Backend

A minimal but complete REST API with Authentication and File Upload systems.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT auth tokens |
| multer | File upload handling |
| dotenv | Environment variable management |
| nodemon | Auto-restart during development |

---

## Features Implemented

### Authentication
- User registration with optional profile image upload
- Password hashing with bcrypt (salt rounds: 10)
- User login with email + password validation
- JWT token generation (expires in 1 day)
- Protected route middleware that verifies JWT

### File Upload
- Image upload via multipart/form-data using multer
- Files stored in `/uploads` folder
- Files renamed using timestamp (e.g. `1711234567890.jpg`)
- Allowed types: `jpeg`, `jpg`, `png`
- Max file size: 2MB
- Uploaded files served statically at `/uploads/<filename>`
- Profile image attached to user on register or updated via dedicated route

---

## Project Structure

```
backend/
├── config/
│   ├── config.js          # Central env variable exports
│   ├── database.js        # MongoDB connection logic
│   └── multer.js          # Multer storage + filter config
├── controllers/
│   └── user.controller.js # register, login, getProfile, updateProfileImage
├── middleware/
│   ├── authMiddleware.js  # JWT protect middleware
│   └── multerMiddleware.js# Re-exports multer upload instance
├── models/
│   └── User.js            # Mongoose User schema
├── routes/
│   └── userroutes.js      # All /api/auth routes
├── uploads/               # Uploaded images stored here
├── .env                   # Environment variables (do not commit)
├── .gitignore
├── index.js               # App entry point
└── package.json
```

---

## Setup Instructions

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v16+
- [MongoDB](https://www.mongodb.com/) running locally, or a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

### 2. Install dependencies
```bash
cd backend
npm install
```

### 3. Configure environment variables

Edit the `.env` file in the `backend/` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/authdb
JWT_SECRET=your_super_secret_key
```

> For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### 4. Run the server

Development (auto-restart with nodemon):
```bash
npm run dev
```

Production:
```bash
npm start
```

Server starts at: `http://localhost:5000`

---

## API Endpoints

### Auth Routes — base: `/api/auth`

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| POST | `/register` | No | Register a new user |
| POST | `/login` | No | Login and get JWT token |
| GET | `/profile` | Yes | Get logged-in user profile |
| PUT | `/profile/image` | Yes | Update profile image |

---

## Postman Testing Examples

### Register (with profile image)
```
POST http://localhost:5000/api/auth/register
Body → form-data
  name          → Sanskar Basnet
  email         → sanskar@example.com
  password      → secret123
  profileImage  → (file) photo.jpg
```

### Login
```
POST http://localhost:5000/api/auth/login
Body → raw JSON

{
  "email": sanskar@example.com",
  "password": "secret123"
}
```

Response includes a `token` — copy it for protected requests.

### Get Profile (protected)
```
GET http://localhost:5000/api/auth/profile
Headers:
  Authorization: Bearer <your_token_here>
```

### Update Profile Image (protected)
```
PUT http://localhost:5000/api/auth/profile/image
Headers:
  Authorization: Bearer <your_token_here>
Body → form-data
  profileImage → (file) new-photo.png
```

### Access an uploaded file directly
```
GET http://localhost:5000/uploads/<filename>
```

---

## Notes

- Never commit your `.env` file — it's already in `.gitignore`
- The `uploads/` folder is also gitignored; make sure it exists locally
- JWT tokens expire after 1 day — re-login to get a fresh token
