# Notes Application

A modern full-stack Notes application built with React and Node.js/Express.

![Notes App](https://via.placeholder.com/800x400?text=Notes+Application)

## 🚀 Features

- ✅ Create, Read, Update, Delete (CRUD) notes
- ✅ Beautiful glassmorphism UI with dark theme
- ✅ Responsive design for all screen sizes
- ✅ Loading and empty states
- ✅ Toast notifications for feedback
- ✅ Edit notes via modal dialog
- ✅ Smooth animations and transitions
- ✅ Form validation (Title required)

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite
- CSS3 (Custom properties, Flexbox, Grid)

**Backend:**
- Node.js
- Express.js
- In-memory data storage

## 📁 Project Structure

```
Orbis/
├── backend/
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Error handling
│   │   └── app.js         # Express configuration
│   ├── .env               # Environment variables
│   ├── server.js          # Entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API integration
│   │   ├── App.jsx        # Main component
│   │   └── App.css        # Styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd d:\Orbis
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server** (Terminal 1)
   ```bash
   cd d:\Orbis\backend
   npm run dev
   ```
   Server will run on http://localhost:5000

2. **Start the frontend server** (Terminal 2)
   ```bash
   cd d:\Orbis\frontend
   npm run dev
   ```
   App will open on http://localhost:5173

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/notes` | Get all notes |
| POST | `/notes` | Create a new note |
| PUT | `/notes/:id` | Update a note |
| DELETE | `/notes/:id` | Delete a note |

### Request/Response Examples

**Create Note:**
```bash
curl -X POST http://localhost:5000/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"My Note","description":"Note content"}'
```

**Response:**
```json
{
  "success": true,
  "message": "Note created successfully",
  "data": {
    "id": 1,
    "title": "My Note",
    "description": "Note content",
    "createdAt": "2026-01-22T17:30:00.000Z",
    "updatedAt": "2026-01-22T17:30:00.000Z"
  }
}
```

## 📋 Assumptions

1. **JSON file storage**: Notes are stored in `backend/data/notes.json` and persist across server restarts.
2. **Single user**: No authentication/authorization implemented.
3. **Title validation**: Title is required and cannot be empty.
4. **Description**: Optional, defaults to empty string.
5. **ID generation**: Auto-incrementing integer IDs.
6. **File-based database**: Simple file system storage - suitable for small-scale applications.

## ✨ Bonus Features Implemented

- [x] Edit note functionality
- [x] Improved UI/UX with glassmorphism
- [x] Environment variables (.env file)
- [x] Separation of controllers/services/routes
- [ ] Unit tests (not implemented)

## 🎨 UI Features

- **Dark Theme**: Easy on the eyes
- **Glassmorphism**: Modern frosted glass effect
- **Responsive Grid**: Adapts to screen size
- **Smooth Animations**: Fade in, slide up effects
- **Hover Effects**: Interactive feedback
- **Toast Notifications**: Success/error feedback
- **Loading Spinner**: Visual loading indicator
- **Empty State**: Friendly message when no notes

## 📝 License

MIT License
