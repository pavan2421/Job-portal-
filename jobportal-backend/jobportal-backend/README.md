# CareerBridge Backend

Spring Boot REST API for the AI-Powered Job Portal & Placement Management System.

## Requirements
- Java 21
- MySQL 8+
- Maven (or use the included Maven wrapper after generating one in your IDE)

## 1. Create the database

```sql
CREATE DATABASE job_portal_db;
```

## 2. Configure database credentials

Edit `src/main/resources/application.properties`, or set environment variables:

Windows CMD:
```bat
set DB_USERNAME=root
set DB_PASSWORD=your_mysql_password
```

PowerShell:
```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

Set a strong `JWT_SECRET` before deployment. The development default is only for local learning.

## 3. Run

From this folder:

```bash
mvn spring-boot:run
```

The API runs at `http://localhost:8080`.

## API overview

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/jobs` | Public |
| GET | `/api/jobs/{id}` | Public |
| POST | `/api/jobs` | Recruiter JWT |
| PUT | `/api/jobs/{id}` | Owner recruiter JWT |
| DELETE | `/api/jobs/{id}` | Owner recruiter JWT |
| POST | `/api/applications/jobs/{jobId}` | Student JWT |
| GET | `/api/applications/me` | Student JWT |
| GET | `/api/applications/recruiter` | Recruiter JWT |
| PATCH | `/api/applications/{id}/status?status=SHORTLISTED` | Owning recruiter JWT |
| GET | `/api/students/me/profile` | Student JWT |
| PUT | `/api/students/me/profile` | Student JWT |

## Example registration request

```json
{
  "fullName": "Demo Student",
  "email": "student@example.com",
  "password": "StrongPass123",
  "role": "STUDENT"
}
```

Recruiter registration uses `"role": "RECRUITER"`.

## Example login request

```json
{
  "email": "student@example.com",
  "password": "StrongPass123"
}
```

The response includes a JWT token. For protected endpoints send:

`Authorization: Bearer YOUR_TOKEN`

## Important implementation notes

- Passwords are stored using BCrypt hashes.
- JWT authentication is stateless.
- Public registration cannot create ADMIN accounts.
- Students can apply once per job.
- Recruiters can manage only their own job posts and applications.
- CORS permits the local Vite origin `http://localhost:5173`.
- JPA `ddl-auto=update` is useful for local development; use migrations such as Flyway for production.
- Resume file storage, company profile management, admin screens, AI matching, pagination and automated tests are planned follow-up milestones.
