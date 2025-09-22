Sweet Shop Management System 🍭
A full-stack web application for managing a sweet shop inventory with user authentication, real-time inventory tracking, and admin management capabilities.

🚀 Features
🔐 Authentication & Authorization

User registration and login with JWT tokens
Role-based access control (User/Admin)
Secure password hashing with bcrypt
Protected routes and API endpoints

🍬 Sweet Management

Browse complete sweet catalog with categories
Advanced search and filtering by name, category, and price
Real-time inventory tracking
Purchase functionality with quantity validation
Admin-only sweet creation, editing, and deletion

👑 Admin Panel

Comprehensive inventory dashboard with statistics
Stock level monitoring (out of stock, low stock alerts)
Bulk restock capabilities
Sweet management (CRUD operations)
Real-time inventory value calculations

🎨 Modern UI/UX

Responsive design for all devices
Beautiful gradient themes and animations
Intuitive user interface with Tailwind CSS
Real-time loading states and error handling

🛠️ Technology Stack
Backend

Runtime: Node.js with TypeScript
Framework: Express.js
Database: SQLite with raw SQL queries
Authentication: JWT tokens
Validation: Joi schema validation
Security: Helmet, CORS, Rate limiting
Testing: Jest with Supertest

Frontend

Framework: React 18 with TypeScript
State Management: React Query for server state
Routing: React Router DOM
Forms: React Hook Form with validation
Styling: Tailwind CSS with custom components
HTTP Client: Axios with interceptors
Testing: React Testing Library

📋 Prerequisites

Node.js (v16 or higher)
npm or yarn package manager

🔧 Installation & Setup
1. Clone the Repository
bashgit clone https://github.com/yourusername/sweet-shop-management.git
cd sweet-shop-management
2. Backend Setup
bashcd backend
npm install

# Create environment file
cp .env.example .env

# Edit .env with your configuration
PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-here
FRONTEND_URL=http://localhost:3000

# Start the backend server
npm run dev
3. Frontend Setup
bashcd ../frontend
npm install

# Start the frontend development server
npm start
4. Access the Application

Frontend: http://localhost:3000
Backend API: http://localhost:5000
API Documentation: http://localhost:5000 (JSON format)

📚 API Endpoints
Authentication

POST /api/auth/register - User registration
POST /api/auth/login - User login
GET /api/auth/profile - Get user profile (protected)

Sweet Management

GET /api/sweets - Get all sweets (protected)
GET /api/sweets/search - Search sweets (protected)
GET /api/sweets/:id - Get sweet by ID (protected)
POST /api/sweets - Create sweet (admin only)
PUT /api/sweets/:id - Update sweet (admin only)
DELETE /api/sweets/:id - Delete sweet (admin only)

Inventory Operations

POST /api/sweets/:id/purchase - Purchase sweet (protected)
POST /api/sweets/:id/restock - Restock sweet (admin only)

Utility

GET /api/health - Health check endpoint

🧪 Testing
Backend Tests
bashcd backend
npm test                    # Run all tests
npm run test:watch         # Watch mode
npm run test:coverage      # Coverage report
Frontend Tests
bashcd frontend
npm test                   # Run all tests
npm test -- --coverage    # Coverage report
🗄️ Database Schema
Users Table
sqlCREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user' CHECK(role IN ('user', 'admin')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
Sweets Table
sqlCREATE TABLE sweets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price REAL NOT NULL CHECK(price > 0),
  quantity INTEGER NOT NULL CHECK(quantity >= 0),
  description TEXT,
  image_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
👤 User Roles & Permissions
Regular User

Browse sweet catalog
Search and filter sweets
Purchase sweets (decreases inventory)
View purchase history

Admin User

All user permissions
Access to admin panel
Create, edit, and delete sweets
Restock inventory
View sales analytics

🎯 Usage Examples
Creating an Admin User
javascript// Option 1: Update existing user in database
UPDATE users SET role = 'admin' WHERE username = 'yourusername';

// Option 2: Create sample data script
node scripts/createAdmin.js
Adding Sample Sweets
javascript// Use the provided script
node scripts/addSweets.js
🚀 Production Deployment
Backend (Heroku/Railway)
bash# Build the application
npm run build

# Set environment variables
NODE_ENV=production
JWT_SECRET=your-production-secret
DATABASE_URL=your-production-db-url

# Deploy to your platform
Frontend (Vercel/Netlify)
bash# Build the application
npm run build

# Set environment variables
REACT_APP_API_URL=https://your-backend-url.com/api

# Deploy the build folder
🔒 Security Features

JWT token authentication
Password hashing with bcrypt
Input validation with Joi
SQL injection prevention
Rate limiting on API endpoints
CORS configuration
Helmet security headers

🤖 My AI Usage
AI Tools Used

Claude (Anthropic): Primary AI assistant for architecture design, code generation, debugging, and documentation
GitHub Copilot: Code completion and boilerplate generation
ChatGPT: Additional consultation for best practices

How AI Impacted My Workflow
🏗️ Architecture & Design
Claude helped design the overall system architecture, suggesting clean separation between services, controllers, and middleware. AI provided guidance on choosing appropriate technologies and design patterns for both backend and frontend components.
💻 Code Generation

Used GitHub Copilot for generating TypeScript interfaces and repetitive patterns
Claude generated comprehensive test suites following TDD principles
AI helped create consistent error handling patterns and validation schemas

🧪 Testing Implementation
Claude was instrumental in creating comprehensive test cases covering edge cases and helped implement both unit and integration tests. AI suggested effective testing strategies and mocking approaches.
🎨 Frontend Development
AI assisted in creating modern, responsive React components with proper TypeScript typing. Claude helped implement complex state management patterns using React Query and provided suggestions for UX improvements.
🔍 Problem Solving & Debugging
Used AI to troubleshoot TypeScript compilation issues, optimize database queries, and implement security best practices. Claude helped resolve authentication flows and middleware configurations.
📚 Documentation & Best Practices
AI provided explanations of advanced concepts and helped ensure code follows SOLID principles and clean architecture guidelines.
Reflection
Working with AI tools significantly accelerated development while maintaining code quality. AI was particularly valuable for rapid prototyping, comprehensive testing, and following industry best practices. However, I maintained critical oversight of all AI-generated code, reviewing and refining it to ensure it met project requirements.
📁 Project Structure
sweet-shop/
├── backend/
│   ├── src/
│   │   ├── controllers/         # API route handlers
│   │   ├── middleware/          # Authentication & validation
│   │   ├── routes/              # Route definitions
│   │   ├── services/            # Business logic
│   │   ├── types/               # TypeScript definitions
│   │   └── __tests__/           # Test files
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   ├── contexts/            # React contexts
│   │   ├── pages/               # Page components
│   │   ├── services/            # API services
│   │   └── App.tsx              # Main component
│   ├── package.json
│   └── tailwind.config.js
└── README.md
🐛 Troubleshooting
Common Issues
Backend won't start

Check if port 5000 is available
Verify environment variables are set
Check database file permissions

Frontend can't connect to backend

Ensure backend is running on port 5000
Check CORS configuration
Verify API_BASE_URL in frontend

Database errors

Ensure SQLite database file exists
Check table schema matches expectations
Verify write permissions in backend directory

🤝 Contributing

Fork the repository
Create a feature branch: git checkout -b feature/amazing-feature
Commit your changes: git commit -m 'Add amazing feature'
Push to the branch: git push origin feature/amazing-feature
Open a Pull Request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
👨‍💻 Author
S N Charanraj

GitHub:(https://github.com/Charru-gowda)
Email: charanrajgowda488@gmail.com

🙏 Acknowledgments

React and Node.js communities for excellent documentation
Tailwind CSS for the beautiful styling framework
SQLite for the lightweight database solution
AI tools (Claude, GitHub Copilot) for development assistance


Built with ❤️ and modern web technologies