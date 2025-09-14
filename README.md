# Minima

Minima is a minimalist MERN stack task management application with natural language processing. Built with MongoDB, Express.js, React, and Node.js, it offers a streamlined architecture that emphasizes simplicity and performance.

## Features

- **Natural Language Input**: Add tasks using plain English like "Call Bob tomorrow 9am #work 20min urgent"
- **Smart Parsing**: Automatically extracts due dates, time estimates, priority, and tags
- **Clean Interface**: Minimal, focused UI for task management
- **Real-time Updates**: Instant task creation, completion, and deletion

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (optional - app will work without it)

### Installation

1. Clone the repository and install dependencies:

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Running the Application

1. **Start MongoDB (Optional)**
   - If you have MongoDB installed locally, start it
   - If not, the app will show a warning but continue to work

2. **Start the Backend Server**
   ```bash
   cd server
   npm run dev
   ```
   - Server will run at `http://localhost:4000`
   - You should see "Connected to MongoDB" or a fallback message

3. **Start the Frontend Client**
   ```bash
   cd client
   npm run dev
   ```
   - Client will run at `http://localhost:5173` (Vite default)
   - Open this URL in your browser

### Usage

1. Open `http://localhost:5173` in your browser
2. Use the input field to add tasks with natural language:
   - "Meeting with team tomorrow 2pm #work 1 hour high priority"
   - "Buy groceries this evening #personal 30min"
   - "Call dentist urgent #health"
3. Tasks will be automatically parsed and organized
4. Click checkboxes to mark tasks complete
5. Use delete buttons to remove tasks

### API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `POST /api/parse` - Parse natural language text into task data

### Project Structure

```
minima/
├── server/          # Backend API
│   ├── models/      # MongoDB schemas
│   ├── routes/      # API routes
│   ├── ai/          # Natural language parser
│   └── index.js     # Server entry point
├── client/          # Frontend React app
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # React entry point
│   └── vite.config.js   # Vite configuration
└── README.md
```