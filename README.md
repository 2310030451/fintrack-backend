# FinTrack Backend System

## 🚀 Project Overview

FinTrack is a production-quality backend system for a finance dashboard application that provides comprehensive financial record management with role-based access control. The system enables users to track income and expenses, analyze financial trends, and generate insights through optimized dashboard APIs.

**Why it exists**: To provide a secure, scalable, and professional backend solution for personal and business financial management with enterprise-grade authentication and authorization.

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Joi
- **Security**: Helmet, CORS
- **Logging**: Morgan
- **API Documentation**: Swagger/OpenAPI
- **Environment**: dotenv

## 📁 Project Structure

```
fintrack-backend/
├── src/
│   ├── config/          # Database and app configuration
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Authentication, validation, logging
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── services/        # Business logic layer
│   ├── scripts/         # Database seeding script
│   └── utils/           # Helper functions
├── .env                 # Environment variables
├── .env.example         # Environment variables template
├── package.json         # Dependencies and scripts
├── server.js            # Application entry point
└── README.md            # This file
```

## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fintrack-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/fintrack
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRE=7d
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Seed the database (optional but recommended)**
   ```bash
   npm run seed
   ```
   This creates test users and sample financial records for testing.

5. **Start MongoDB**
   Ensure MongoDB is running on your system or update the `MONGODB_URI`.

6. **Run the application**
   ```bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`.

## 📖 API Documentation

### Swagger Documentation
Visit `http://localhost:5000/api-docs` for interactive API documentation.

### Base URL
`http://localhost:5000/api/v1`

## 🔐 API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/auth/register` | Register new user | Public |
| POST | `/auth/login` | User login | Public |
| GET | `/auth/profile` | Get current user profile | Protected |

### User Management (Admin Only)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/users` | Get all users with pagination | ADMIN |
| GET | `/users/stats` | Get user statistics | ADMIN |
| GET | `/users/:id` | Get user by ID | ADMIN |
| PUT | `/users/:id` | Update user | ADMIN |
| PATCH | `/users/:id/deactivate` | Deactivate user | ADMIN |

### Financial Records

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/records` | Create new record | ANALYST, ADMIN |
| GET | `/records` | Get records with filtering | All Authenticated |
| GET | `/records/stats` | Get record statistics | All Authenticated |
| GET | `/records/:id` | Get record by ID | All Authenticated |
| PUT | `/records/:id` | Update record | ANALYST, ADMIN |
| DELETE | `/records/:id` | Delete record (soft delete) | ADMIN |

### Dashboard APIs

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/dashboard/summary` | Total income, expense, net balance | All Authenticated |
| GET | `/dashboard/category` | Category-wise totals | All Authenticated |
| GET | `/dashboard/trends` | Monthly income vs expenses | All Authenticated |
| GET | `/dashboard/recent` | Last 5 transactions | All Authenticated |

### Health Check

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/health` | API health check | Public |

## 🎭 Role-Based Access Control

### Role Permissions Table

| Role | Permissions |
|------|-------------|
| **VIEWER** | Read only - Can view dashboard data and financial records |
| **ANALYST** | Read + Create/Update - Can create and update financial records |
| **ADMIN** | Full access - Can manage users, create/update/delete records |

### Access Matrix

| Endpoint | VIEWER | ANALYST | ADMIN |
|----------|--------|---------|-------|
| Dashboard APIs | ✅ | ✅ | ✅ |
| GET Records | ✅ | ✅ | ✅ |
| POST Records | ❌ | ✅ | ✅ |
| PUT Records | ❌ | ✅ | ✅ |
| DELETE Records | ❌ | ❌ | ✅ |
| User Management | ❌ | ❌ | ✅ |

## 📊 Sample API Responses

### Authentication Response
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "ANALYST",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Dashboard Summary Response
```json
{
  "success": true,
  "data": {
    "totalIncome": 50000,
    "totalExpense": 20000,
    "netBalance": 30000,
    "recordCount": 25
  }
}
```

### Records List Response
```json
{
  "success": true,
  "data": {
    "records": [
      {
        "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
        "amount": 1500,
        "type": "income",
        "category": "Salary",
        "date": "2024-01-15T00:00:00.000Z",
        "notes": "Monthly salary",
        "createdBy": {
          "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
          "name": "John Doe",
          "email": "john@example.com"
        },
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    }
  }
}
```

## 🔍 Query Parameters

### Records Filtering
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `startDate`: Filter by start date (YYYY-MM-DD)
- `endDate`: Filter by end date (YYYY-MM-DD)
- `type`: Filter by type (income/expense)
- `category`: Filter by category
- `minAmount`: Minimum amount filter
- `maxAmount`: Maximum amount filter

**Example**: `GET /api/v1/records?page=1&limit=10&type=expense&category=food`

### Dashboard Trends
- `months`: Number of months to include (default: 12)

### Recent Transactions
- `limit`: Number of recent transactions (default: 5)

## 🧪 Testing

### Test Users (after running `npm run seed`)

| Email | Role | Password |
|-------|------|----------|
| admin@fintrack.com | ADMIN | admin123 |
| analyst@fintrack.com | ANALYST | analyst123 |
| viewer@fintrack.com | VIEWER | viewer123 |

### Sample API Requests

#### Register a new user
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "ANALYST"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Create a financial record
```bash
curl -X POST http://localhost:5000/api/v1/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{
    "amount": 1500.00,
    "type": "income",
    "category": "Salary",
    "date": "2024-01-15",
    "notes": "Monthly salary"
  }'
```

#### Get dashboard summary
```bash
curl -X GET http://localhost:5000/api/v1/dashboard/summary \
  -H "Authorization: Bearer <your-jwt-token>"
```

## 🛡 Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Authorization**: Granular access control
- **Input Validation**: Comprehensive validation using Joi
- **Security Headers**: Helmet middleware for security headers
- **CORS Protection**: Configurable CORS settings
- **Request Logging**: Morgan middleware for request tracking

## 🏗 Database Schema

### User Model
```javascript
{
  name: String (required, max 50),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['ADMIN', 'ANALYST', 'VIEWER'], default: 'VIEWER'),
  status: String (enum: ['active', 'inactive'], default: 'active'),
  timestamps: true
}
```

### Record Model
```javascript
{
  amount: Number (required, positive),
  type: String (required, enum: ['income', 'expense']),
  category: String (required, max 50),
  date: Date (required, default: now),
  notes: String (optional, max 500),
  createdBy: ObjectId (ref: 'User', required),
  isDeleted: Boolean (default: false),
  timestamps: true
}
```

## 📝 Assumptions & Design Decisions

1. **JWT for Authentication**: Chosen for simplicity and stateless authentication
2. **Soft Delete Implementation**: Records are marked as deleted instead of being physically removed
3. **Single-User Ownership**: Each record belongs to exactly one user (except admins can view all)
4. **Role Hierarchy**: Admin > Analyst > Viewer in terms of permissions
5. **Date-based Filtering**: Records are primarily filtered by date ranges for financial analysis
6. **Category System**: Flexible category system without predefined categories
7. **Pagination**: Implemented for all list endpoints to handle large datasets

## 🚀 Development

### Environment Variables
Copy `.env.example` to `.env` and update the values:
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment mode (development/production)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT signing
- `JWT_EXPIRE`: JWT expiration time
- `CORS_ORIGIN`: Allowed CORS origin

### Project Scripts
- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon
- `npm run seed`: Seed database with test data
- `npm test`: Run tests

## 📊 Error Handling

The API uses standard HTTP status codes and returns consistent error responses:

```json
{
  "success": false,
  "error": "Error message description"
}
```

Common status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (authentication required)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions, please open an issue in the repository.

---

**Note**: This is a backend API only. Frontend integration is required for a complete application.
