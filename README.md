# Inventory Management System (Learning Project)

This is a comprehensive Backend API project built while studying Backend Engineering and training with **TS Academy**. 

The goal of this project is to build a real-world Inventory Management System from scratch, starting with basic CRUD operations and moving into advanced topics like Authentication and Middleware.

## Current Progress
- [x] Basic Server Setup (Node.js & Express)
- [x] Database Connection (MongoDB & Mongoose)
- [x] Product Model & Schema
- [x] Product CRUD Routes (Create, Read, Update, Delete)
- [ ] User Authentication (JWT & Bcrypt) - **Coming Next**
- [ ] Role-Based Access Control (Admin vs. Staff)
- [ ] Advanced Querying & Filtering

## Tech Stack
- **Backend:** Node.js, Express
- **Database:** MongoDB via Mongoose
- **Environment Management:** Dotenv
- **Tools:** Postman / Thunder Client (for API testing)

## Project Structure
- `config/`: Database configuration
- `controllers/`: Logic for handling requests
- `models/`: Database blueprints (Schemas)
- `routes/`: API endpoint definitions

## How to Run Locally
1. Clone the repo.
2. Run `npm install`.
3. Create a `.env` file with your `MONGO_URI` and `PORT`.
4. Start the server with `npm run dev` or `nodemon app.js`.