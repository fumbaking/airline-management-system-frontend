# Airline Management System – Frontend

**Student:** Fumba Huriro  
**Student ID:** 25401  
**University:** Adventist University of Central Africa (AUCA)  
**Course:** INSY 8322 – Web Technology and Internet  
**Lecturer:** Patrick DUSHIMIMANA  
**Academic Year:** 2026–2027  

## Project Description

The Airline Management System lets an airline manage its flights and lets passengers book tickets and check in. This is the React frontend that connects to the Spring Boot backend through Axios.

## Backend Repository

https://github.com/fumbaking/airline-management-system-backend

## How to Run

### 1. Start PostgreSQL
Make sure PostgreSQL is running on port **1122** with:
- Database: `airline_db`
- Username: `postgres`
- Password: `postgres`

### 2. Start the Spring Boot Backend
```
cd path/to/backend
mvn spring-boot:run
```
The backend runs on **http://localhost:8080**

### 3. Start the React Frontend
```
cd airline-management-system-frontend
npm install
npm run dev
```
The frontend runs on **http://localhost:5173**

## Tech Stack
- React + Vite
- React Router
- Axios
- Spring Boot
- PostgreSQL
