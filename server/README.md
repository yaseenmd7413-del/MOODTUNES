# MoodTunes Backend API

## Project Overview
This is the backend API for the MoodTunes web application. It is responsible for handling user requests, recommending music based on selected moods, and managing user data. Currently, this project is configured with a clean, scalable REST API architecture. 

## Folder Structure
```text
server/
│
├── config/             # Database and third-party service configurations
├── controllers/        # Request handlers (business logic layer)
├── middleware/         # Custom Express middleware (e.g., error handling, auth)
├── models/             # Database schemas and models
├── routes/             # API route definitions
├── services/           # Reusable services (e.g., external API integrations)
├── utils/              # Helper functions and utilities
├── .env.example        # Environment variable template
├── package.json        # Project metadata and dependencies
└── server.js           # Express application entry point
```

## Installation Instructions

1. Ensure you have Node.js installed.
2. Clone the repository and navigate to the `server` directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy the environment variables template:
   ```bash
   cp .env.example .env
   ```

## Available Scripts

In the project directory, you can run:

- `npm start`: Runs the app in production mode.
- `npm run dev`: Runs the app in development mode using `nodemon`. The server will automatically restart if you make edits.

## Future Development Roadmap
- Database integration (e.g., MongoDB with Mongoose)
- Implement Spotify API integration in `services/spotifyService.js`
- User authentication and authorization (JWT)
- Full business logic implementation in controllers
