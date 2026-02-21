# FleetFlow 🚚

**Enterprise Fleet Management System** - A production-grade, full-stack logistics platform that replaces inefficient manual logbooks with a centralized, rule-based digital hub for delivery fleet lifecycle optimization, driver safety monitoring, and financial performance tracking.

---

## 🎯 Features

- **Vehicle Fleet Management** - Track vehicles in real-time (Available, On Trip, In Shop, Retired)
- **Driver Profiles & Safety** - License validation, safety scores, and duty status tracking
- **Trip Dispatch & Logistics** - Complete workflow from Draft → Dispatched → Completed
- **Maintenance Scheduling** - Auto status locking and service tracking
- **Fuel Logging** - Expense tracking with trip-level cost attribution
- **Analytics & Reports** - Financial summaries, efficiency metrics, and ROI analysis

---

## 🏗️ Tech Stack

### Backend
- **Node.js** + **Express.js** - REST API server
- **PostgreSQL** - Relational database
- **Socket.IO** - Real-time communication
- **JWT** - Authentication & authorization
- **bcryptjs** - Password hashing

### Frontend
- **React 18** + **Vite** - Fast modern UI
- **TailwindCSS** - Utility-first styling
- **React Router** - Client-side routing
- **Chart.js** - Data visualization
- **Axios** - HTTP client
- **Socket.IO Client** - Real-time updates

---

## 🚀 Quick Start (Completely Offline Setup)

This project runs **100% offline** on your local machine with no external API dependencies.

### Prerequisites

1. **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
2. **PostgreSQL** (v14 or higher) - [Download here](https://www.postgresql.org/download/)
3. **Git** (optional) - For cloning the repository

### Step 1: Clone/Download the Project

```bash
git clone https://github.com/rajpendkalkar123/Fleet_Flow.git
cd FleetFlow
```

Or download and extract the ZIP file.

### Step 2: Setup PostgreSQL Database

1. **Start PostgreSQL server** (if not already running)
   ```bash
   # Windows
   pg_ctl -D "C:\Program Files\PostgreSQL\15\data" start
   
   # macOS (Homebrew)
   brew services start postgresql
   
   # Linux
   sudo systemctl start postgresql
   ```

2. **Create database**
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create database
   CREATE DATABASE fleetflow;
   \q
   ```

3. **Initialize schema** (run from project root)
   ```bash
   psql -U postgres -d fleetflow -f database/schema.sql
   ```

### Step 3: Backend Setup

1. **Navigate to project root**
   ```bash
   cd FleetFlow
   ```

2. **Configure environment variables**
   ```bash
   # Copy example env file
   copy .env.example .env    # Windows
   # cp .env.example .env    # macOS/Linux
   ```

3. **Edit `.env` file with your PostgreSQL credentials**
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=fleetflow
   DB_USER=postgres
   DB_PASSWORD=your_postgres_password
   
   PORT=5001
   NODE_ENV=development
   
   JWT_SECRET=change_this_to_a_secure_random_string
   JWT_EXPIRES_IN=7d
   
   CORS_ORIGIN=http://localhost:5173
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Initialize database with seed data** (optional)
   ```bash
   node scripts/init_db.js
   ```

6. **Start backend server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

   You should see:
   ```
   ==================================================
   🚀 FleetFlow System is LIVE!
   📡 Port: 5001
   💻 Environment: development
   ==================================================
   ```

### Step 4: Frontend Setup

1. **Open a new terminal** and navigate to frontend directory
   ```bash
   cd database/frontend
   ```

2. **Configure environment variables**
   ```bash
   copy .env.example .env    # Windows
   # cp .env.example .env    # macOS/Linux
   ```

3. **Edit `database/frontend/.env` file**
   ```env
   VITE_API_URL=http://localhost:5001/api
   VITE_SOCKET_URL=http://localhost:5001
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

   Frontend will start at: **http://localhost:5173**

### Step 5: Access the Application

1. Open your browser and navigate to: **http://localhost:5173**
2. Create a new account or use default credentials (if seeded):
   - Email: `admin@fleetflow.com`
   - Password: `admin123`

---

## 📦 Project Structure

```
FleetFlow/
├── database/
│   ├── frontend/            # React frontend application
│   │   ├── src/
│   │   │   ├── api/        # API integration (axios)
│   │   │   ├── components/  # Reusable UI components
│   │   │   ├── features/    # Feature-specific code (auth, etc.)
│   │   │   ├── pages/       # Route pages
│   │   │   ├── sockets/     # Socket.IO client setup
│   │   │   └── utils/       # Helper functions
│   │   ├── .env             # Frontend environment config
│   │   └── package.json     # Frontend dependencies
│   └── schema.sql           # PostgreSQL schema
│
├── src/                     # Backend Node.js application
│   ├── config/              # Database configuration
│   ├── controllers/         # Route handlers
│   ├── middleware/          # Auth, RBAC, error handling
│   ├── routes/              # API route definitions
│   ├── services/            # Business logic layer
│   ├── sockets/             # Socket.IO server setup
│   └── utils/               # Helper functions
│
├── scripts/
│   ├── init_db.js           # Database initialization
│   └── seed.js              # Seed data script
│
├── .env                     # Backend environment config
├── .gitignore               # Git ignore rules
├── package.json             # Backend dependencies
└── README.md                # This file
```

---

## 🔧 Available Scripts

### Backend

```bash
npm start          # Start production server
npm run dev        # Start development server (with nodemon)
npm run db:init    # Initialize database
```

### Frontend

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

---

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Vehicles
- `GET /api/vehicles` - Get all vehicles
- `POST /api/vehicles` - Create vehicle
- `PUT /api/vehicles/:id` - Update vehicle
- `DELETE /api/vehicles/:id` - Delete vehicle

### Drivers
- `GET /api/drivers` - Get all drivers
- `POST /api/drivers` - Create driver
- `PUT /api/drivers/:id` - Update driver

### Trips
- `GET /api/trips` - Get all trips
- `POST /api/trips` - Create trip
- `PATCH /api/trips/:id/dispatch` - Dispatch trip
- `PATCH /api/trips/:id/complete` - Complete trip

### Maintenance
- `GET /api/maintenance` - Get maintenance logs
- `POST /api/maintenance` - Create maintenance log

### Fuel
- `GET /api/fuel` - Get fuel logs
- `POST /api/fuel` - Create fuel log

### Analytics
- `GET /api/analytics/dashboard` - Dashboard statistics
- `GET /api/analytics/financial` - Financial reports

---

## 🔐 Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Role-based access control (RBAC)
- ✅ Helmet.js security headers
- ✅ CORS protection
- ✅ Input validation
- ✅ SQL injection prevention (parameterized queries)

---

## 🎨 UI Features

- 🌓 Dark/Light theme toggle
- 📱 Fully responsive design
- 🎭 Glass-morphism effects
- ⚡ Smooth animations
- 📊 Interactive charts
- 🔔 Real-time toast notifications
- 📥 PDF/CSV export functionality

---

## 📝 Environment Variables Reference

### Backend (.env)
| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_NAME` | Database name | `fleetflow` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | - |
| `PORT` | Backend server port | `5001` |
| `NODE_ENV` | Environment mode | `development` |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_EXPIRES_IN` | Token expiration | `7d` |
| `CORS_ORIGIN` | Allowed frontend URL | `http://localhost:5173` |

### Frontend (database/frontend/.env)
| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5001/api` |
| `VITE_SOCKET_URL` | Socket.IO server URL | `http://localhost:5001` |

---

## 🐛 Troubleshooting

### Database Connection Issues
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution:** Make sure PostgreSQL is running:
```bash
# Check PostgreSQL status
pg_ctl status

# Start PostgreSQL
pg_ctl -D "C:\Program Files\PostgreSQL\15\data" start
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5001
```
**Solution:** Change the PORT in `.env` file or kill the process using the port.

### Frontend Can't Connect to Backend
**Solution:** 
1. Check backend is running on http://localhost:5001
2. Verify `VITE_API_URL` in `database/frontend/.env` matches backend URL
3. Check CORS settings in backend `src/app.js`

### Missing Dependencies
```
Error: Cannot find module 'express'
```
**Solution:** Run `npm install` in both root and `database/frontend` directories.

---

## 📄 License

This project is licensed under the ISC License.

---

## 👨‍💻 Development

Built with ❤️ using modern web technologies for enterprise fleet management.

**No external API dependencies - Runs completely offline!**

---

## 🔄 Migration from Old Project

If you're migrating from an old version of this project:

1. **Update dependencies**: Run `npm install` in both root and frontend
2. **Remove Spline dependency**: The 3D background has been replaced with CSS gradients
3. **Configure .env files**: Use the new .env.example templates
4. **Database migration**: Re-run `database/schema.sql` if schema changed
5. **Clear browser cache**: Ctrl+Shift+Delete to avoid stale assets

---

## 📞 Support

For issues, questions, or contributions, please create an issue in the repository.

