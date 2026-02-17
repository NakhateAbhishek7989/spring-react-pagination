# Spring Boot Pagination Project (10K Records)

This project demonstrates efficient **Server-Side Pagination** using Spring Boot, JPA/Hibernate, and a Frontend interface. It is designed to handle large datasets (10,000+ records) without slowing down the application by fetching only the required data per page.

## 🚀 Features
- **Server-Side Pagination:** Fetches only specific rows (e.g., 10 per page) instead of loading all 10,000 records into memory.
- **Bulk Data Seeding:** Includes a script to instantly generate 10,000 dummy user records for testing.
- **Search & Sort:** (Optional) Ready to support filtering and sorting.
- **REST API:** Clean JSON responses for frontend consumption.

## 🛠 Tech Stack
- **Backend:** Java 17+, Spring Boot 3.x, Spring Data JPA, Lombok
- **Database:** MySQL / PostgreSQL
- **Frontend:** React / Angular / Vue (Or any HTTP Client)
- **Build Tool:** Maven / Gradle

---

## 📂 Project Structure
Ensure your files are organized like this:

```text
my-pagination-project/
│
├── backend/                  # Spring Boot Application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/org/pagination/
│   │   │   │   ├── entity/   # Contains Users.java
│   │   │   │   ├── repo/     # UserRepository
│   │   │   │   ├── controller/ # UserController
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
├── frontend/                 # Your UI Application
│   ├── src/
│   ├── public/
│   └── package.json
│
├── database/                 # SQL Scripts
│   └── seed_data.sql         # Script to insert 10,000 records
│
└── README.md




⚙️ Step-by-Step Setup Guide
1. Database Setup (Important)
Before running the backend, you must set up the database and insert the dummy data.

Open your database tool (MySQL Workbench, DBeaver, pgAdmin, etc.).
Create a new database named pagination_db.
Run the Seed Script:
Locate the file: database/seed_data.sql.
Copy the content and execute it in your SQL editor.
Warning: This script will truncate (delete) existing data in the users table.
Verify data: Run SELECT count(*) FROM users; to ensure you have 10,000 rows.
2. Backend Setup (Spring Boot)
Navigate to the backend folder:
Bash

cd backend
Configure Database Connection:
Open src/main/resources/application.properties and update your credentials:
properties

spring.datasource.url=jdbc:mysql://localhost:3306/pagination_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
Build & Run:
Bash

# For Maven
mvn clean install
mvn spring-boot:run

# For Gradle
./gradlew bootRun
Verify Backend:
Open Postman or Browser and hit: http://localhost:8080/api/users?page=0&size=10
3. Frontend Setup
Navigate to the frontend folder:
Bash

cd frontend
Install Dependencies:
Bash

npm install
Configure API URL:
Ensure your frontend API service points to the backend:
Look for a file like src/services/api.js or src/constants.js.
Set Base URL: http://localhost:8080
Run Frontend:
Bash

npm start


Access Application:
Open http://localhost:3000 (or your configured port) in your browser.
🗄 Database Seed Script (10,000 Records)
If you lost the SQL file, here is the query to generate 10,000 dummy users.
File Location: database/seed_data.sql

(Note: This script is optimized for MySQL. For PostgreSQL, use generate_series)

SQL

-- 1. Create Table (If not exists via Hibernate)
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    fname VARCHAR(255),
    lname VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    mobile VARCHAR(20),
    Country VARCHAR(50),
    city VARCHAR(50),
    state VARCHAR(50),
    pincode VARCHAR(20),
    image_path VARCHAR(255),
    role VARCHAR(50),
    is_active BOOLEAN
);

-- 2. Clear existing data (CAUTION: Deletes all users)
TRUNCATE TABLE users;

-- 3. Insert 10,000 Records
DELIMITER $$
CREATE PROCEDURE IF NOT EXISTS insert_dummy_users()
BEGIN
    DECLARE i INT DEFAULT 1;
    START TRANSACTION;
    WHILE i <= 10000 DO
        INSERT INTO users (fname, lname, email, mobile, Country, city, state, pincode, image_path, role, is_active)
        VALUES (
            CONCAT('FirstName', i),
            CONCAT('LastName', i),
            CONCAT('user', i, '@example.com'),
            CONCAT('999999', LPAD(i, 4, '0')),
            'USA', 'New York', 'NY', '10001', '/images/default.png', 'ROLE_USER', TRUE
        );
        SET i = i + 1;
    END WHILE;
    COMMIT;
END$$
DELIMITER ;

CALL insert_dummy_users();
DROP PROCEDURE IF EXISTS insert_dummy_users;



🔌 API Endpoints
Method	Endpoint	Description
GET	/api/users	Get paginated users (Params: page, size)
GET	/api/users/{id}	Get single user by ID
POST	/api/users	Create new user
PUT	/api/users/{id}	Update user
DELETE	/api/users/{id}	Delete user
Example Pagination Request:

http

GET /api/users?page=0&size=20
page: Page number (0-indexed)
size: Number of records per page
🐛 Troubleshootings
Port 8080 already in use:
Change port in application.properties: server.port=8081
Database Connection Refused:
Ensure MySQL/Postgres service is running.
Check username/password in application.properties.
Duplicate Entry Error:
The email field is unique. If running the SQL script twice, ensure you TRUNCATE the table first or drop the procedure.
CORS Error (Frontend):
Add @CrossOrigin(origins = "http://localhost:3000") to your Backend Controller.


