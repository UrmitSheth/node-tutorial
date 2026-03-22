# Frontend - MERN Todo Application

React frontend application built with Vite for the MERN Todo application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── App.jsx        # Main app component
│   │   ├── TodoForm.jsx   # Todo creation form
│   │   ├── TodoList.jsx   # Todo list display
│   │   └── TodoItem.jsx   # Individual todo item
│   ├── styles/
│   │   ├── index.css      # Global styles
│   │   ├── App.css        # App component styles
│   │   ├── TodoForm.css   # Form styles
│   │   ├── TodoList.css   # List styles
│   │   └── TodoItem.css   # Item styles
│   ├── api.js             # API client configuration
│   └── main.jsx           # App entry point
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── package.json           # Dependencies
└── .gitignore             # Git ignore rules
```

## Available Scripts

### `npm run dev`
Runs the app in development mode with hot module replacement.

### `npm run build`
Builds the app for production to the `dist` folder.

### `npm run preview`
Previews the production build locally.

## Features

### Create Todos
- Add title (required)
- Add optional description
- Set priority level
- Set optional due date
- Form validation prevents empty submissions

### Manage Todos
- **Toggle Completion**: Checkbox to mark todos as done
- **Edit**: Button to edit todos (extensible)
- **Delete**: Button to remove todos
- **Filter**: View All, Active, or Completed todos
- **Refresh**: Reload todos from server

### Statistics
Real-time display of:
- Total number of todos
- Active (incomplete) todos
- Completed todos

### UI Features
- Responsive design (mobile, tablet, desktop)
- Priority color coding (Low: green, Medium: orange, High: red)
- Loading states
- Error messages
- Empty state messaging

## API Configuration

The app connects to the backend API configured in `vite.config.js`:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true
  }
}
```

API calls are made through `src/api.js` using Axios.

## Styling

The application uses a custom CSS design system with:
- CSS variables for consistent theming
- Flexbox and Grid layouts
- Responsive breakpoints
- Smooth transitions and animations
- Modern component-based styling

### Color Scheme
- Primary: #667eea (Blue)
- Secondary: #764ba2 (Purple)
- Danger: #f56565 (Red)
- Success: #48bb78 (Green)
- Warning: #ed8936 (Orange)

## Component Architecture

### App.jsx
Main component managing:
- Todo state
- API communication
- Filter state
- Error handling
- Loading states

### TodoForm.jsx
Controlled form for creating todos with:
- Title input (required)
- Description textarea
- Priority dropdown
- Date picker
- Submit button

### TodoList.jsx
Todo list container handling:
- Filtering logic
- Empty states
- Passing props to TodoItem

### TodoItem.jsx
Individual todo rendering with:
- Checkbox for completion
- Title and description display
- Priority badge
- Due date formatting
- Edit and delete buttons

## API Integration

### Get All Todos
```javascript
GET /api/todos
```

### Create Todo
```javascript
POST /api/todos
{
  "title": "string",
  "description": "string",
  "priority": "low|medium|high",
  "dueDate": "YYYY-MM-DD"
}
```

### Update Todo
```javascript
PUT /api/todos/:id
{
  "completed": boolean,
  "title": "string",
  "priority": "low|medium|high"
}
```

### Delete Todo
```javascript
DELETE /api/todos/:id
```

## Performance Optimization

- Code splitting at route level
- Lazy loading components
- Efficient state management
- Memoization where needed
- CSS optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dependencies

- **react** - UI library
- **react-dom** - React DOM rendering
- **axios** - HTTP client
- **vite** - Build tool
- **@vitejs/plugin-react** - React plugin for Vite

## Troubleshooting

### App won't start
- Ensure all dependencies are installed: `npm install`
- Check Node.js version compatibility
- Clear `node_modules` and reinstall if issues persist

### Backend connection error
- Verify backend is running on port 5000
- Check API proxy configuration in `vite.config.js`
- Open DevTools Network tab to debug requests

### Styles not loading
- Check that CSS files are imported correctly
- Clear browser cache
- Restart dev server

### Port 3000 already in use
- Change port in `vite.config.js` server configuration
- Or kill the process using the port

## Development Tips

- Use React DevTools for component inspection
- Check Network tab in DevTools for API calls
- Use Console for debugging
- Test responsive design with DevTools device emulation

## Deployment

Build for production:
```bash
npm run build
```

Deploy the `dist` folder to any static hosting service (Vercel, Netlify, GitHub Pages, etc.)

For backend API, update the API endpoint in production to point to your backend server.
