# Robotic Hand Exoskeleton Application Setup

## Frontend (React)

To start the frontend React server:

1. Open the `frontend` folder.
2. In the terminal, run the following command:

```bash
npm start
```

## Backend (Spring Boot)

To start the backend application:

1. Open the `backend` folder.
2. In the terminal, run:

```bash
mvn spring-boot:run
```

### Database Setup

* This application uses a **MySQL server**.
* You can recreate the database by running the `db_creation.sql` script.
* Ensure the MySQL server is running **before** starting the backend application.

### Backend Configuration

* Navigate to `backend/src/main/resources/application.properties`.
* Set the following:

  * Port for the backend server.
  * MySQL database **username** and **password**.
* To enable requests from the frontend, make sure to set the `@CrossOrigin` URL in the Controllers to match the React server address.

## ESP32 (Arduino Nano ESP32)

* The `esp32_` folder contains the code for the Arduino Nano ESP32 board.
* Update the code with your **Wi-Fi network name and password** before flashing the board.

## Frontend Configuration

* To modify API URLs, go to:

```
frontend/src/utils/constants.js
```

* Update the following:

  * Backend API URL.
  * ESP API URL.

---
