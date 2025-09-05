# Healthcare Backend

A Node.js backend API for managing users, patients, doctors, and their mappings in a healthcare system. Built with Express.js, Sequelize ORM, and PostgreSQL.

## Features

- User registration and authentication (JWT-based)
- CRUD operations for Patients and Doctors
- Assign and remove doctors for patients (many-to-many mapping)
- Secure endpoints with authentication middleware

## Project Structure

```
.
├── config/
├── controllers/
├── middlewares/
├── migrations/
├── models/
├── routes/
├── seeders/
├── .env
├── .gitignore
├── package.json
├── server.js
```

## Getting Started

### Prerequisites

- Node.js (v14+)
- PostgreSQL

### Installation

1. Clone the repository:
   ```sh
   git clone <repo-url>
   cd healthcare-backend
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

3. Configure environment variables in `.env`:
   ```
   PORT=5000
   DB_NAME=healthcareDB
   DB_USER=postgres
   DB_PASSWORD=yourpassword
   DB_HOST=localhost
   DB_PORT=5433
   SECRET_KEY=your_secret_key
   ```

4. Run database migrations:
   ```sh
   npx sequelize-cli db:migrate
   ```

5. Start the server:
   ```sh
   npm start
   ```

## API Endpoints

### Auth

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token

### Patients

- `POST /api/patients/` - Create patient (auth required)
- `GET /api/patients/` - List all patients (auth required)
- `GET /api/patients/:id` - Get patient detail (auth required)
- `PUT /api/patients/:id` - Update patient (auth required)
- `DELETE /api/patients/:id` - Delete patient (auth required)

### Doctors

- `POST /api/doctors/` - Create doctor (auth required)
- `GET /api/doctors/` - List all doctors
- `GET /api/doctors/:id` - Get doctor detail
- `PUT /api/doctors/:id` - Update doctor (auth required)
- `DELETE /api/doctors/:id` - Delete doctor (auth required)

### Patient-Doctor Mapping

- `POST /api/mappings/` - Assign doctor to patient (auth required)
- `DELETE /api/mappings/:id` - Remove doctor from patient (auth required)
- `GET /api/mappings/` - List all mappings
- `GET /api/mappings/:patientId` - List doctors for a patient

