# Agriculture Equipment Inventory System

Full-stack demo: Node/Express + MongoDB backend and React frontend (Vite + Tailwind).

## Quick start (local MongoDB)

1. Clone or unzip project
2. Backend:
   - cd backend
   - npm install
   - copy `.env.example` to `.env` and set `MONGO_URI` (default is a local MongoDB)
   - npm run seed
   - npm run dev
3. Frontend:
   - cd frontend
   - npm install
   - npm run start
4. Visit frontend (Vite) port shown in terminal (usually http://localhost:5173)

Seeded users:
- admin@agri.com / admin123 (role: admin)
- manager@agri.com / manager123 (role: manager)
- customer@agri.com / customer123 (role: customer)

Place your usecase image at `frontend/public/usecase.jpg` to show in /docs/usecase
