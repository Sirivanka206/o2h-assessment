# Mini Project Management Portal

A simple task management portal built to match the project requirements.

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
# set MONGO_URI and JWT_SECRET in .env
npm start
```

### MongoDB Setup (Windows)
If MongoDB is not installed, install MongoDB Community Server from https://www.mongodb.com/try/download/community.
Then start MongoDB manually in PowerShell:
```powershell
mongod --dbpath "C:\data\db"
```
If MongoDB is installed as a Windows service, start it with:
```powershell
net start MongoDB
```

### Frontend
```bash
cd frontend
npm install
npm start
```

### Running Tests
```bash
cd backend
npm test
```

## Folder Structure
```
project-root/
frontend/
├─ src/
├─ components/
├─ pages/
└─ services/
backend/
├─ routes/
├─ controllers/
├─ models/
└─ config/
```

## Technical Constraints
Frontend:
- React.js
- Axios
- CSS

Backend:
- Node.js + Express

## API Endpoints
- `POST /auth/register`
- `POST /auth/login`
- `GET /tasks`
- `POST /tasks`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`

## Authentication
The API uses JWT bearer tokens for task route protection.
After logging in, store the token locally and send it in the `Authorization: Bearer <token>` header.

## Example Request
POST /tasks
```json
{
  "title": "Build Login Page",
  "description": "Create a responsive login page",
  "status": "Pending"
}
```

## Database Design
Task Table
| Field | Type |
| --- | --- |
| id | Integer / ObjectId |
| title | String |
| description | Text |
| status | String |
| created_at | Timestamp |

## Screenshots

### Login Page
The beautiful login interface with a vibrant purple-to-blue gradient background:
- 🔐 Login heading with emoji
- 📧 Email input field with label
- 🔑 Password input field with label
- 🚀 Login button with gradient styling
- Link to create a new account

### Dashboard
The main dashboard with colorful task management interface:
- **Navigation Bar**: Gradient logo "🚀 PM Portal", Dashboard & Add Task links, Dark mode toggle (🌙), and Logout button
- **Animated Gradient Background**: Beautiful purple-to-blue-to-pink gradient that cycles continuously
- **Statistics Cards**: 
  - 📊 Total Tasks (purple/blue gradient)
  - ⏳ Pending Tasks (orange gradient)
  - ✅ Completed Tasks (green gradient)
  - All cards have smooth hover animations
- **Search & Filter Section**:
  - Search box for filtering tasks
  - Filter buttons with emoji icons: 📋 All, ⏳ Pending, 🔄 In Progress, ✅ Completed
  - Sort dropdown (Newest first / Oldest first)
- **Tasks Table**:
  - Gradient purple-to-blue header
  - Status badges with color coding:
    - ⏳ Pending (orange badge)
    - 🔄 In Progress (blue badge)
    - ✅ Completed (green badge)
  - Action buttons: ✓ Complete (green) and 🗑️ Delete (red)
  - Pagination controls

### Add Task Page
The task creation form with elegant styling:
- Centered form card with rounded corners
- 🎯 Task Title input field
- 📝 Description textarea (minimum 20 characters)
- 🎨 Status dropdown with emoji options:
  - ⏳ Pending
  - 🔄 In Progress
  - ✅ Completed
- ➕ Create Task button with gradient styling (blue to purple)
- Animated gradient background matching the dashboard

## Key Features Demonstrated in Screenshots
✨ **Visual Design**:
- Vibrant gradient backgrounds (animated color shifting)
- Color-coded status indicators
- Emoji icons throughout the interface
- Smooth hover effects and transitions
- Responsive layout that works on all devices

🎨 **Interactive Elements**:
- Colorful buttons with gradient backgrounds
- Filter buttons highlighting active state
- Stat cards with pulse animation on hover
- Table rows with hover effects
- Dark mode toggle button

## Assumptions
- This implementation uses MongoDB.
- The frontend and backend are run separately in development.
- Task status values are `Pending`, `In Progress`, and `Completed`.
