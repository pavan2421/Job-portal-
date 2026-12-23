
# CareerBridge – Online Job Portal & Recruitment Management System

CareerBridge is a full-stack web application designed to connect job seekers and recruiters through a single platform. It simplifies the recruitment process by allowing students to search and apply for jobs while enabling recruiters to post job openings and manage applications.

## 🚀 Features

### 👨‍🎓 Student Module
- Student registration and login.
- Create and manage student profiles.
- Browse and search available job opportunities.
- Apply for suitable job openings.
- Track application status.

### 🏢 Recruiter Module
- Recruiter registration and login.
- Create and manage recruiter profiles.
- Post new job openings.
- Update and delete job postings.
- View students who applied for jobs.
- Manage applications and update their status.

### 🔐 Authentication & Security
- Secure user authentication.
- JWT-based authentication.
- Role-based authorization using Spring Security.
- Separate access for students and recruiters.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | Backend application development |
| Spring Data JPA | Database operations |
| Spring Security | Authentication and authorization |
| JWT | Token-based authentication |
| React.js | Frontend development |
| MySQL | Relational database |
| Maven | Dependency management |
| Git & GitHub | Version control |
| Postman | API testing |

## 🏗️ Project Architecture

The application follows a client-server architecture.

```text
              React.js Frontend
                     |
                     | HTTP Requests
                     |
              Spring Boot Backend
                     |
          -------------------------
          |           |           |
      Controller   Service   Repository
          |           |           |
          -------------------------
                     |
              Spring Data JPA
                     |
                  MySQL
```

## 📂 Project Structure

```text
CareerBridge/
│
├── jobportal-frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── assets/
│   │   └── App.jsx
│   ├── package.json
│   └── index.html
│
├── jobportal-backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/
│   │   │   │       └── careerbridge/
│   │   │   │           ├── controller/
│   │   │   │           ├── service/
│   │   │   │           ├── repository/
│   │   │   │           ├── model/
│   │   │   │           ├── dto/
│   │   │   │           └── config/
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
└── README.md
```

## 💻 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/CareerBridge.git
cd CareerBridge
```

### 2. Configure the MySQL Database

Create a database in MySQL:

```sql
CREATE DATABASE careerbridge;
```

Update the database configuration in the backend's `application.properties` file:

properties
spring.datasource.url=jdbc:mysql://localhost:3306/careerbridge
spring.datasource.username=root
spring.datasource.password=mysql

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true


### 3. Run the Backend

Open the backend directory:

```bash
cd jobportal-backend
```

Start the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend will start on:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd jobportal-frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the frontend in your browser using the URL displayed in the terminal, typically:

```text
http://localhost:5173
```

## 🔄 Application Workflow

1. Students and recruiters register on the platform.
2. Users log in using their credentials.
3. The application authenticates users using Spring Security and JWT.
4. Students browse available job openings and submit applications.
5. Recruiters create job postings and view applications.
6. Recruiters update application statuses.
7. Students can track the progress of their applications.

## 🔒 Security

- Spring Security handles application security.
- JWT tokens support authenticated requests.
- Role-based authorization restricts access to student and recruiter functionality.
- Passwords should be stored using secure password hashing.

## 🎯 Project Objectives

- Simplify the job application and recruitment process.
- Provide a common platform for students and recruiters.
- Reduce manual recruitment activities.
- Enable efficient job and application management.
- Implement secure authentication and role-based access.

## 🔮 Future Enhancements

- Resume upload and management.
- Email notifications for application updates.
- Advanced job search and filtering.
- AI-based job recommendations.
- Interview scheduling.
- Recruiter analytics dashboard.

