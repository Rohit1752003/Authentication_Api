# Notes API

A secure and scalable RESTful API built with **Node.js, Express.js, MongoDB, and Mongoose**. The project provides user authentication, authorization, password management, JWT-based sessions, refresh tokens, and email-based password reset functionality.

## 🚀 Features

### Authentication

* User registration
* User login
* Password hashing using bcrypt
* JWT-based authentication
* Protected routes
* Get authenticated user details

### Authorization

* Role-based authorization
* User and Admin roles
* Admin-protected routes

### Password Management

* Change password
* Forgot password functionality
* Secure reset token generation
* SHA-256 hashed reset tokens stored in the database
* Reset token expiration
* Password reset confirmation
* Email-based password reset links using Nodemailer and Gmail

### Token Management

* JWT Access Tokens
* Refresh Tokens
* Refresh token verification
* Generate new access tokens
* Refresh token storage
* Logout functionality
* HttpOnly cookie support

### Validation & Error Handling

* Request validation using Zod
* Custom API error handling
* Centralized error handler
* Async controller error handling
* Consistent API responses

---

# 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token (JWT)
* bcryptjs
* Nodemailer
* Zod
* dotenv

---

# 📁 Project Structure

```text
src/
│
├── controllers/
│   ├── user.controller.js
│   ├── admin.controller.js
│   └── changePass.js
│
├── middleware/
│   ├── auth.middleware.js
│   ├── isAdmin.js
│   └── validate.js
│
├── models/
│   └── user.model.js
│
├── routes/
│   └── user.routes.js
│
├── utils/
│   ├── apiError.js
│   ├── apiResponce.js
│   ├── asyncHandler.js
│   ├── email.js
│   └── jwt.js
│
├── validators/
│   └── validation.js
│
└── app.js
```

---

# 🔐 Authentication Flow

```text
User Login
    ↓
Verify Email and Password
    ↓
Generate Access Token
    ↓
Generate Refresh Token
    ↓
Store Refresh Token
    ↓
Access Protected Routes
```

---

# 🔄 Refresh Token Flow

```text
Access Token Expires
       ↓
Client Sends Refresh Token
       ↓
Verify Refresh Token
       ↓
Verify User
       ↓
Generate New Access Token
```

---

# 🔑 Forgot Password Flow

```text
User Requests Password Reset
        ↓
Generate Random Reset Token
        ↓
Hash Token Using SHA-256
        ↓
Store Hashed Token in Database
        ↓
Send Original Token in Email
        ↓
User Opens Reset Link
        ↓
Backend Hashes Received Token
        ↓
Verify Token and Expiration
        ↓
Update Password
        ↓
Delete Reset Token
```

---

# 📡 API Endpoints

| Method   | Endpoint                          | Description                            |
| -------- | --------------------------------- | -------------------------------------- |
| POST     | `/api/auth/register`              | Register a new user                    |
| POST     | `/api/auth/login`                 | Login user                             |
| GET      | `/api/auth/me`                    | Get authenticated user                 |
| GET      | `/api/auth/admin`                 | Admin protected route                  |
| PUT      | `/api/auth/forget-password`       | Change password for authenticated user |
| POST/PUT | `/api/auth/forgot-password`       | Request password reset                 |
| PUT      | `/api/auth/reset-password/:token` | Reset password                         |
| POST     | `/api/auth/refresh-token`         | Generate new access token              |
| POST     | `/api/auth/logout`                | Logout user                            |

> Note: Update the HTTP methods and endpoint names above if they differ from your final implementation.

---

# ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRE=7d

EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password

NODE_ENV=development
```

⚠️ **Never commit your `.env` file to GitHub.**

---

# ▶️ Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project:

```bash
cd notes-api
```

Install dependencies:

```bash
npm install
```

Create your `.env` file using the environment variables listed above.

Start the development server:

```bash
npm run dev
```

---

# 📚 What I Learned

Through this project, I practiced:

* Building RESTful APIs
* JWT authentication and authorization
* Access and refresh token implementation
* Middleware design
* Password hashing
* Secure password reset flows
* Role-based authorization
* MongoDB and Mongoose
* Request validation
* Centralized error handling
* Sending emails with Nodemailer
* Using environment variables securely

---

# 🔮 Future Improvements

* Add Notes CRUD functionality
* Add pagination and filtering
* Add refresh token rotation
* Add rate limiting
* Add API documentation using Swagger
* Add automated testing
* Add Docker support
* Deploy the API

---

## 👨‍💻 Author

Rohit
