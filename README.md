# StudyBuddy - Course Management & Enrollment System

StudyBuddy is a full-stack web application designed to connect students with courses and simplify academic course management. The project features a responsive React frontend and a robust Spring Boot backend powered by MySQL.

---

## 🚀 Features

### 👤 Student Features
- **User Authentication**: Secure registration and login.
- **Interactive Dashboard**: View enrolled courses and profile summaries.
- **Course Enrollment**: Browse all available courses, enroll in new courses, and unenroll from existing ones.
- **Profile Management**: View and update contact details (username, email, mobile).

### 🔑 Admin Features
- **Admin Dashboard**: Manage courses and monitor student statistics.
- **Course Management**: Create new courses (defining title, description, and duration) and delete existing ones.
- **Student Monitoring**: View list of registered students in the system.

---

## 🛠️ Tech Stack

### Frontend (Client)
- **Framework**: React 19
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios (for API communication)
- **Styling**: Modern, responsive Custom CSS

### Backend (Server)
- **Framework**: Spring Boot 4.1.x
- **Language**: Java 21
- **Security**: Spring Security (Role-based access control)
- **ORM & Persistence**: Spring Data JPA / Hibernate
- **Database**: MySQL

---

## 📂 Project Structure

```text
StudyBuddy/
├── client/                 # React frontend application
│   ├── public/             # Static files
│   └── src/
│       ├── Assets/         # Image resources
│       ├── Components/     # Reusable UI components (NavBar, SideBars)
│       ├── Pages/          # Page components (Admin/User panels, Auth, Landing)
│       └── Routes.js       # React Router setup
└── server/                 # Spring Boot backend application
    └── src/
        ├── main/
        │   ├── java/com/studybuddy/server/
        │   │   ├── Controller/  # REST Controllers (Endpoints)
        │   │   ├── Model/       # JPA Entities (User, Course)
        │   │   ├── Repository/  # Database Query Interfaces
        │   │   ├── Service/     # Business Logic Layers
        │   │   └── SecutiyConfig/ # CORS & Security Configurations
        │   └── resources/
        │       ├── application.properties.example  # Configuration template
        │       └── application.properties          # Local config (git-ignored)
        └── test/           # Unit and Integration Tests
```

---

## ⚙️ Prerequisites

Before setting up the project, make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18.x or above)
- [Java Development Kit (JDK)](https://www.oracle.com/java/technologies/downloads/) (v21)
- [Maven](https://maven.apache.org/download.cgi)
- [MySQL Server](https://dev.mysql.com/downloads/installer/)

---

## 🏃 Run the Project Locally

### 1. Database Setup
1. Open your MySQL client and create a database named `studybuddy`:
   ```sql
   CREATE DATABASE studybuddy;
   ```

### 2. Backend Setup (Spring Boot)
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Copy the database configuration template:
   ```bash
   cp src/main/resources/application.properties.example src/main/resources/application.properties
   ```
3. Open `src/main/resources/application.properties` and replace `YOUR_DATABASE_USERNAME` and `YOUR_DATABASE_PASSWORD` with your MySQL credentials:
   ```properties
   spring.datasource.username=your_mysql_username
   spring.datasource.password=your_mysql_password
   ```
4. Build and run the Spring Boot server:
   - **Using Maven**:
     ```bash
     mvn spring-boot:run
     ```
   - **Using Maven Wrapper**:
     ```bash
     ./mvnw spring-boot:run   # On Linux/macOS
     mvnw.cmd spring-boot:run # On Windows
     ```
   The backend API will be running on `http://localhost:8080`.

### 3. Frontend Setup (React)
1. Navigate to the `client` directory:
   ```bash
   cd ../client
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
   The web application will open automatically in your browser at `http://localhost:3000`.

---

## 🛡️ Security & Environment Guidelines
- **Git Ignore**: The `server/src/main/resources/application.properties` file contains database credentials and is configured in `.gitignore` to prevent leaking keys/passwords to GitHub.
- Never commit sensitive database credentials, API keys, or private certificates. Always copy the `.example` config template and update it locally.
