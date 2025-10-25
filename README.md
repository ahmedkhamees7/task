# Submission Dashboard (React Frontend)

## Setup

1. Install Node.js (v16+ recommended)
2. Run:
   ```
   npm install
   npm run dev
   ```
3. Open the URL printed by Vite (usually http://localhost:5173)

## Notes

- The frontend expects a backend API at `http://localhost:5000/api/entries`
  Endpoints:
    GET /api/entries
    POST /api/entries  { name, email, amount }
    PUT /api/entries/:id/approve
    PUT /api/entries/:id/reject { reason }

- This project uses Vite. If you prefer Create React App, you can adjust package.json.

