# A to Z Financial Solution Hub – Backend

## Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file** (copy from example):
   ```bash
   cp .env.example .env
   ```
   Update `MONGODB_URI` and `JWT_SECRET` in `.env`.

4. **Start MongoDB** (make sure MongoDB is running locally or use MongoDB Atlas URI).

5. **Run the server:**
   ```bash
   npm run dev    # development with hot-reload
   npm start      # production
   ```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/quotations` | ❌ Public | Submit a consultation request |
| GET | `/api/quotations` | 🔒 JWT | List all quotations (admin) |
| GET | `/api/quotations/:id` | 🔒 JWT | Get single quotation |
| PATCH | `/api/quotations/:id/status` | 🔒 JWT | Update quotation status |
| DELETE | `/api/quotations/:id` | 🔒 JWT | Delete a quotation |
| POST | `/api/auth/login` | ❌ Public | Admin login → returns JWT |

## Frontend Config

Set `VITE_API_URL` in your frontend `.env`:
```
VITE_API_URL=http://localhost:5000/api
```
