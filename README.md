# Social Media API

## OVERVIEW
This Project is called Social Media API. Built with using Node.js, Express.js and MongoDB. This API supports user authentication, post management, comments, likes, and following different users. It also includes different validations, rate limiting, access control, 26 automated test using JEST with Supertest.

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- JEST
- Supertest
- Bcrypt
- And more...

## Features
- User registration and authorization
- Access and Refresh tokens(JWT)
- Post management
- Comment Management
- Follow/Unfollow
- Likes/Unlike
- Input validation
- Rate Limiting
- Pagination with limit and search
- 26 integration tests

## Installation 
### 1. Clone the repository

```bash
git clone https://github.com/Reyedew/Social-Media-API
cd Social-Media-API
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a .env file based on .env.example.

Configure your MongoDB connection and JWT secrets.

### 4. Start the Application

```bash
npm start
```

### Optional. Test the Application
**Warning:** The test database is cleared before running the tests.

Configure TEST_DB_URL in your .env file. Use a separate MongoDB database named social_media_test.

```bash
npm test
```

## API Endpoints

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | /api/auth/register | Register a new user | No |
| POST | /api/auth/login | Log in | No |
| POST | /api/auth/refresh | Refresh access token | Refresh cookie |
| POST | /api/auth/logout | Log out | No access token required |

### Posts

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | /api/posts | Create a post | Yes |
| GET | /api/posts | Get all posts | No |
| GET | /api/posts/top | Get top posts | No |
| GET | /api/posts/:id | Get a specific post | No |
| PATCH | /api/posts/:id | Update a post | Yes |
| DELETE | /api/posts/:id | Delete a post | Yes |
| POST | /api/posts/:id/like | Like a post | Yes |
| DELETE | /api/posts/:id/like | Unlike a post | Yes |

### Comments

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | /api/comments/post/:id | Create a comment on a post | Yes |
| GET | /api/comments/post/:id | Get comments for a post | No |
| PATCH | /api/comments/:id | Update a comment | Yes |
| DELETE | /api/comments/:id | Delete a comment | Yes |

### Users

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | /api/users | Get all users | No |
| GET | /api/users/me | Get current user profile | Yes |
| PATCH | /api/users/me | Update current user profile | Yes |
| DELETE | /api/users/me | Delete current user account | Yes |
| GET | /api/users/:id | Get a specific user | No |
| GET | /api/users/:id/stats | Get user statistics | No |

### Follows

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | /api/follows/:id | Follow a user | Yes |
| DELETE | /api/follows/:id | Unfollow a user | Yes |
| GET | /api/follows/:id/followers | Get user followers | No |
| GET | /api/follows/:id/following | Get users followed by a user | No |

## Author

Ihor Hrytskiv
