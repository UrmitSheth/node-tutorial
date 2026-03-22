# MERN Stack Todo Application

A complete full-stack todo list application built with MongoDB, Express, React, and Node.js.

## Project Structure

```
todo-mern-app/
├── backend/          # Express.js backend API
├── frontend/         # React frontend application
└── README.md        # Project documentation
```

## Features

✅ Create, Read, Update, Delete (CRUD) todos
✅ Mark todos as completed
✅ Set priority levels (Low, Medium, High)
✅ Add due dates to todos
✅ Add descriptions to todos
✅ Filter todos (All, Active, Completed)
✅ Real-time UI updates
✅ Responsive design
✅ Error handling
✅ RESTful API

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-Origin Resource Sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **CSS3** - Styling

## Prerequisites

Before running this project, ensure you have:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
MONGODB_URI=mongodb://localhost:27017/todo-app
PORT=5000
NODE_ENV=development
```

4. Start the backend server:
```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Todos

- **GET** `/api/todos` - Get all todos
- **GET** `/api/todos/:id` - Get a specific todo
- **POST** `/api/todos` - Create a new todo
- **PUT** `/api/todos/:id` - Update a todo
- **DELETE** `/api/todos/:id` - Delete a todo
- **GET** `/api/health` - Health check

### Request/Response Format

#### Create Todo
```json
POST /api/todos
{
  "title": "Buy groceries",
  "description": "Milk, bread, eggs",
  "priority": "medium",
  "dueDate": "2024-03-20"
}
```

#### Update Todo
```json
PUT /api/todos/:id
{
  "completed": true,
  "priority": "high"
}
```

## Usage

1. **Start MongoDB** (if running locally):
```bash
mongod
```

2. **Start Backend** (from backend folder):
```bash
npm run dev
```

3. **Start Frontend** (from frontend folder in a new terminal):
```bash
npm run dev
```

4. **Open your browser** and navigate to:
```
http://localhost:3000
```

## Features Description

### Add Todo
- Enter a title (required)
- Add optional description
- Set priority level
- Optionally set a due date
- Click "Add Todo" button

### Manage Todos
- **Toggle Completion**: Click the checkbox to mark as done
- **Edit**: Click the edit button (extensible feature)
- **Delete**: Click the delete button to remove a todo
- **Filter**: Use filter buttons to show All, Active, or Completed todos
- **Refresh**: Reload todos from the server

### View Statistics
- Total todos count
- Active todos count
- Completed todos count

## Build and Deployment

### Frontend Build
```bash
cd frontend
npm run build
```

This creates a `dist` folder ready for deployment.

### Backend Deployment
Ensure your MongoDB connection string is properly configured in the `.env` file before deploying.

## Error Handling

The application includes comprehensive error handling:
- API request errors are caught and displayed to users
- Form validation prevents empty submissions
- Database connection errors are logged
- HTTP error responses are handled gracefully

## Database Schema

### Todo Model
```javascript
{
  _id: ObjectId,
  title: String (required, max 100 chars),
  description: String (max 500 chars),
  completed: Boolean (default: false),
  priority: String (enum: 'low', 'medium', 'high'),
  dueDate: Date (optional),
  createdAt: Date,
  updatedAt: Date
}
```

## Contributing

Feel free to fork this project and submit pull requests for improvements.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check your MONGODB_URI in `.env`
- Verify MongoDB is listening on the correct port

### CORS Error
- Ensure backend server is running on port 5000
- Check that CORS middleware is properly configured

### Frontend Won't Connect to API
- Verify backend is running
- Check API proxy in `vite.config.js`
- Open browser DevTools and check Network tab for failed requests

### Port Already in Use
Change the port in `.env` (backend) or `vite.config.js` (frontend) to another available port.

## Support

For issues or questions, please check the documentation or open an issue on the repository.

---

Happy Todo-ing! ✓
