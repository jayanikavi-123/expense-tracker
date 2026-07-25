# Expense Tracker — CRUD Web Application

A simple full-stack web app to log expenses, categorize them, and see a running total.
Built with **Node.js + Express** (backend), **MongoDB + Mongoose** (database), and plain **HTML/CSS/JS** (frontend).

## Features
- **Create** — add a new expense (title, amount, category, date)
- **Read** — view all expenses in a table, newest first
- **Update** — edit any existing expense
- **Delete** — remove an expense
- **Running total** — automatically recalculated on every change

## Project structure
```
expense-tracker/
├── server.js              # Express app entry point
├── models/Expense.js       # Mongoose schema
├── routes/expenses.js      # CRUD API routes
├── public/                 # Frontend (HTML/CSS/JS)
│   ├── index.html
│   ├── style.css
│   └── script.js
├── test.http                # REST Client test requests (VS Code)
├── .env.example
└── package.json
```

## Setup

1. **Install dependencies**
   ```
   npm install
   ```

2. **Set up MongoDB Atlas** (free tier is fine)
   - Create a cluster at https://www.mongodb.com/cloud/atlas
   - Get your connection string (Connect → Drivers)
   - Copy `.env.example` to `.env` and paste your connection string:
     ```
     MONGO_URI=your_connection_string_here
     PORT=3000
     ```

3. **Run the server**
   ```
   npm run dev
   ```
   (uses nodemon, so it restarts automatically on file changes)

4. **Open the app**
   Visit `http://localhost:3000` in your browser.

## Testing the API directly
Open `test.http` in VS Code with the **REST Client** extension installed, and click "Send Request" above any request to test the API without touching the frontend.

## API Reference

| Method | Route                  | Description           |
|--------|-------------------------|------------------------|
| GET    | /api/expenses            | Get all expenses      |
| GET    | /api/expenses/:id         | Get one expense       |
| POST   | /api/expenses            | Create an expense      |
| PUT    | /api/expenses/:id         | Update an expense      |
| DELETE | /api/expenses/:id         | Delete an expense      |
