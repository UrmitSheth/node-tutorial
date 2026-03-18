# Backend API - MERN Todo Application

Express.js backend server for the MERN Todo application with MongoDB integration.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update MongoDB connection string in `.env`:
```
MONGODB_URI=mongodb://localhost:27017/todo-app
PORT=5000
NODE_ENV=development
```

## Running the Server

### Development Mode
```bash
npm run dev
```
Uses Nodemon for auto-restart on file changes.

### Production Mode
```bash
npm start
```

## Project Structure

```
backend/
├── models/
│   └── Todo.js        # Todo schema and model
├── routes/
│   └── todos.js       # API routes for todos
├── server.js          # Express server setup
├── package.json       # Dependencies
├── .env.example       # Environment variables template
└── .gitignore         # Git ignore rules
```

## API Endpoints

All endpoints return JSON responses.

### GET /api/todos
Retrieve all todos sorted by creation date (newest first).

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "completed": false,
    "priority": "medium",
    "dueDate": "2024-03-20T00:00:00.000Z",
    "createdAt": "2024-03-17T10:00:00.000Z",
    "updatedAt": "2024-03-17T10:00:00.000Z"
  }
]
```

### GET /api/todos/:id
Retrieve a specific todo by ID.

**Parameters:**
- `id` (string) - Todo ID

**Response:** Single todo object or 404 error

### POST /api/todos
Create a new todo.

**Request Body:**
```json
{
  "title": "Buy groceries",
  "description": "Milk, bread, eggs",
  "priority": "medium",
  "dueDate": "2024-03-20"
}
```

**Response:** Created todo with ID (201 status)

### PUT /api/todos/:id
Update an existing todo.

**Parameters:**
- `id` (string) - Todo ID

**Request Body:**
```json
{
  "title": "Updated title",
  "completed": true,
  "priority": "high"
}
```

**Response:** Updated todo object

### DELETE /api/todos/:id
Delete a todo.

**Parameters:**
- `id` (string) - Todo ID

**Response:**
```json
{
  "message": "Todo deleted"
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "Server is running"
}
```

## Validation Rules

### Title
- Required field
- Maximum 100 characters
- Automatically trimmed

### Description
- Optional field
- Maximum 500 characters

### Priority
- Enum: "low", "medium", "high"
- Default: "medium"

### Completed
- Boolean
- Default: false

### Due Date
- Optional ISO date format

## Error Handling

All errors return appropriate HTTP status codes:
- `400` - Bad request (validation error)
- `404` - Not found
- `500` - Server error

Error responses include a message:
```json
{
  "message": "Error description"
}
```

## Database

- **Database Name:** todo-app
- **Collections:** todos
- **Connection:** MongoDB local or cloud

## Environment Variables

```
MONGODB_URI    - MongoDB connection string
PORT          - Server port (default: 5000)
NODE_ENV      - development/production
```

## Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **cors** - Cross-Origin Resource Sharing middleware
- **dotenv** - Environment variables
- **nodemon** - Auto-restart in development (dev only)

## Common Issues

### MongoDB Connection Failed
Ensure MongoDB is running and connection string is correct.

### Port Already in Use
Change the PORT in .env file.

### Mongoose Validation Error
Check that required fields are provided in the correct format.
