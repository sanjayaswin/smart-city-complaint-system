## Smart City Complaint Monitoring and Resolution System

This is a full-stack web application where **citizens** can submit complaints about city issues and **authorities** can monitor, resolve, and analyze them.

### Tech Stack
- **Frontend**: Next.js (React) + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT-based authentication

### Project Structure
- `frontend/` – Next.js + Tailwind responsive UI (role-based dashboards, charts, map embeds)
- `backend/` – Express REST API, MongoDB models, JWT auth, file uploads, analytics

---

### Backend Setup (`backend/`)

1. **Install dependencies**

```bash
cd backend
npm install
```

2. **Configure environment**

```bash
cp .env.example .env
# edit .env if needed (Mongo URL, port, JWT secret)
```

3. **Seed sample data (optional but recommended)**

```bash
npm run seed
```

This creates:
- Citizen: `citizen@example.com` / `password123`
- Authority: `authority@example.com` / `password123`
- Admin: `admin@example.com` / `password123`

4. **Run the backend server**

```bash
npm run dev
```

By default the API runs on `http://localhost:5000` with:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/complaints` (citizen, with image upload)
- `GET /api/complaints/my` (citizen)
- `GET /api/complaints` (authority/admin with filters)
- `GET /api/complaints/:id`
- `PATCH /api/complaints/:id/status` (authority/admin)
- `GET /api/complaints/admin/escalated` (admin)
- `GET /api/complaints/admin/analytics` (admin)

Uploaded images are stored in the local `uploads/` directory and served from `/uploads/...`.

---

### Frontend Setup (`frontend/`)

1. **Install dependencies**

```bash
cd frontend
npm install
```

2. **Configure API base URL**

Create a `.env.local` file in `frontend/` (optional if using defaults):

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
```

3. **Run the Next.js dev server**

```bash
npm run dev
```

By default the frontend will be available at `http://localhost:3000`.

---

### Using the Application

- Visit the **home page** at `/` to see the hero, features, and complaint categories.
- Use **Register** to create a new account (citizen, authority, or admin).
- Or log in with the seeded demo users.
- Role-based dashboards:
  - Citizen: `/citizen/dashboard`
  - Municipal Authority: `/authority/dashboard`
  - Admin / Higher Authority: `/admin/dashboard`

The UI is responsive (single-column on mobile, dashboard with sidebar on desktop), supports dark mode, shows status badges, toast notifications, loading skeletons, and simple map/analytics visualizations for complaints.

