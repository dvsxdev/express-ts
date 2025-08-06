# Installation Guide

This guide will walk you through setting up the Express TypeScript API project from scratch.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

### Required Software

- **Node.js** (version 20.0.0 or higher)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`

- **PostgreSQL** (version 16.0 or higher)
  - Download from [postgresql.org](https://www.postgresql.org/downloads/)

- **Git** (for cloning the repository)
  - Download from [git-scm.com](https://git-scm.com/)

## 🚀 Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd express-ts
```

### 2. Install Dependencies

```bash
# Using npm
npm install

# Using yarn
yarn install
```

This will install all dependencies and automatically run:

- `prisma generate` - Generates Prisma client
- `husky` setup - Configures git hooks

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env  # If .env.example exists
# Or create manually:
touch .env
```

Add the following environment variables to your `.env` file:

```env
# Server Configuration
PORT=3000
HOST=0.0.0.0
NODE_ENV=development

# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"

# Security
JWT_SECRET="your-super-secure-jwt-secret-key-here"
```

#### Environment Variables Explained

| Variable       | Description                          | Required | Default       |
| -------------- | ------------------------------------ | -------- | ------------- |
| `PORT`         | Port number for the server           | No       | `3000`        |
| `HOST`         | Host address for the server          | No       | `0.0.0.0`     |
| `NODE_ENV`     | Environment (development/production) | No       | `development` |
| `DATABASE_URL` | PostgreSQL connection string         | **Yes**  | None          |
| `JWT_SECRET`   | Secret key for JWT token signing     | **Yes**  | `secret`      |

### 4. Database Setup

#### Option A: Local PostgreSQL

1. **Create a database:**

   ```sql
   -- Connect to PostgreSQL
   psql -U postgres

   -- Create database
   CREATE DATABASE express_ts_db;

   -- Create user (optional)
   CREATE USER your_username WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE express_ts_db TO your_username;
   ```

2. **Update DATABASE_URL in .env:**
   ```env
   DATABASE_URL="postgresql://your_username:your_password@localhost:5432/express_ts_db"
   ```

#### Option B: Docker PostgreSQL

1. **Run PostgreSQL container:**

   ```bash
   docker run --name express-ts-postgres \
     -e POSTGRES_DB=express_ts_db \
     -e POSTGRES_USER=your_username \
     -e POSTGRES_PASSWORD=your_password \
     -p 5432:5432 \
     -d postgres:15
   ```

2. **Update DATABASE_URL in .env:**
   ```env
   DATABASE_URL="postgresql://your_username:your_password@localhost:5432/express_ts_db"
   ```

### 5. Database Migration

Run Prisma migrations to set up your database schema:

```bash
# Generate Prisma client (if not done automatically)
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# Optional: Seed the database
npx prisma db seed  # If seed file exists
```

### 6. Verify Installation

Test your installation by running the development server:

```bash
npm run dev
```

You should see output similar to:

```
Server is running on port 0.0.0.0:3000
```

### Git Hooks

Husky is automatically configured with pre-commit hooks that will:

- Run ESLint checks
- Format code with Prettier
- Run type checking

If you need to bypass hooks temporarily:

```bash
git commit --no-verify -m "commit message"
```

## 🚀 Running the Application

### Development Mode

```bash
npm run dev
```

Features in development mode:

- Hot reload with nodemon
- TypeScript compilation on-the-fly
- Detailed error messages
- Development logging

### Production Mode

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build TypeScript to JavaScript
npm start            # Start production server
npm run lint:check   # Check for linting errors
npm run lint:fix     # Fix linting errors automatically
npm run format:fix   # Format code with Prettier
```

## 🎉 Success!

You should now have a fully functional Express TypeScript API running locally. The application includes:

- ✅ TypeScript compilation
- ✅ Database connectivity
- ✅ Hot reload development
- ✅ Code quality tools
- ✅ Security middleware
- ✅ Logging system
- ✅ Error handling

Happy coding! 🚀
