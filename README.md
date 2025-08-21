# TaskFlow - Full-Stack Todo Application

A modern, full-featured todo application built with React, Node.js, Express, and MongoDB. Features user authentication, task management with tags and due dates, and a beautiful responsive interface.

## Features

### 🔐 Authentication
- User signup and login with JWT tokens
- Secure password hashing with bcrypt
- Protected routes and middleware
- Persistent login sessions

### 📝 Task Management
- Create, read, update, and delete tasks
- Mark tasks as completed or pending
- Set due dates with visual indicators
- Add multiple tags for organization
- Rich descriptions and titles

### 🔍 Filtering & Search
- Filter by status (all, pending, completed)
- Search tasks by title and description
- Filter by tags
- Real-time filtering without page reload

### 🎨 Modern UI
- Beautiful, responsive design with TailwindCSS
- Smooth animations with Framer Motion
- Clean cards with hover effects
- Gradient backgrounds and shadows
- Mobile-first responsive design

### 📊 Dashboard Features
- Task statistics and completion rates
- Visual progress indicators
- Due date highlighting (overdue, today, tomorrow)
- Tag-based organization

## Tech Stack

### Frontend
- **React 18** - UI framework with hooks
- **TypeScript** - Type safety
- **TailwindCSS** - Styling and responsive design
- **Framer Motion** - Animations and transitions
- **Axios** - HTTP client
- **Date-fns** - Date formatting and manipulation
- **Lucide React** - Modern icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd taskflow-todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your configurations:
   ```env
   MONGODB_URI=mongodb://localhost:27017/todoapp
   JWT_SECRET=your_super_secret_jwt_key_here
   PORT=5000
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGODB_URI` in your `.env` file.

5. **Run the application**
   
   For development (runs both frontend and backend):
   ```bash
   npm run dev
   ```
   
   Or run them separately:
   ```bash
   # Backend only (runs on http://localhost:5000)
   npm run server
   
   # Frontend only (runs on http://localhost:5173)
   npm run client
   ```

6. **Open your browser**
   
   Navigate to `http://localhost:5173` to use the application.

## Project Structure

```
├── src/                          # Frontend source code
│   ├── components/              # React components
│   │   ├── Auth/               # Authentication components
│   │   ├── Dashboard/          # Dashboard components
│   │   └── common/             # Shared components
│   ├── context/                # React Context providers
│   └── App.tsx                 # Main App component
├── server/                      # Backend source code
│   ├── config/                 # Configuration files
│   ├── middleware/             # Express middleware
│   ├── models/                 # Mongoose models
│   ├── routes/                 # API routes
│   └── index.js               # Server entry point
├── .env                        # Environment variables
└── README.md                   # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - Get all tasks (with filtering)
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/toggle` - Toggle task status

## Usage

### Authentication
1. Create an account or login with existing credentials
2. Your session will persist across browser visits

### Managing Tasks
1. **Create Tasks**: Click "New Task" to open the task form
2. **Edit Tasks**: Click the edit icon on any task card
3. **Complete Tasks**: Click the circle icon to mark as complete
4. **Delete Tasks**: Click the trash icon (with confirmation)

### Organization
1. **Tags**: Add multiple tags when creating/editing tasks
2. **Due Dates**: Set optional due dates with visual indicators
3. **Filters**: Use the filter bar to find specific tasks
4. **Search**: Search across task titles and descriptions

## Database Schema

### User Model
```javascript
{
  username: String (unique, 3-20 chars)
  email: String (unique, valid email)
  password: String (hashed, min 6 chars)
  timestamps: createdAt, updatedAt
}
```

### Task Model
```javascript
{
  title: String (required, max 100 chars)
  description: String (optional, max 500 chars)
  dueDate: Date (optional)
  status: String (pending|completed)
  tags: [String] (array of tags, max 20 chars each)
  userId: ObjectId (reference to User)
  timestamps: createdAt, updatedAt
}
```

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication with 7-day expiration
- Protected API routes with auth middleware
- Input validation and sanitization
- CORS configuration for secure cross-origin requests
- MongoDB injection protection through Mongoose

## Development

### Available Scripts
- `npm run dev` - Run both frontend and backend in development mode
- `npm run client` - Run only the frontend (Vite dev server)
- `npm run server` - Run only the backend (with nodemon)
- `npm run build` - Build the frontend for production
- `npm run lint` - Run ESLint for code quality

## Deployment

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update API URLs if needed

### Backend Deployment
1. Set up your production MongoDB database
2. Configure environment variables on your hosting platform
3. Deploy the `server` folder
4. Ensure CORS settings allow your frontend domain

### Environment Variables for Production
```env
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=your_strong_production_secret
PORT=5000
NODE_ENV=production
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


Built with ❤️