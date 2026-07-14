# MoodTunes

## Project Description
MoodTunes is a web application that recommends music based on the user's mood. Users can select from various moods such as Happy, Sad, Relaxed, Angry, Energetic, Romantic, and Calm. Future updates will integrate the Spotify API to provide personalized playlist recommendations.

## Team Members
- [Your Name/Teammate 1]
- [Your Name/Teammate 2]

## Folder Structure
```text
MoodTunes/
│
├── client/                 # Frontend files
│   ├── index.html          # Main HTML entry point
│   ├── css/
│   │   └── style.css       # Styles for the UI
│   ├── js/
│   │   └── app.js          # Frontend logic and interactivity
│   └── assets/             # Images, fonts, and other static assets
│
├── server/                 # Backend files
│   ├── server.js           # Main Express server file
│   ├── routes/             # Express route definitions
│   ├── controllers/        # Route logic and handlers
│   ├── models/             # Database models
│   ├── package.json        # Node.js dependencies and scripts
│   └── .env.example        # Example environment variables
│
├── .gitignore              # Files to ignore in Git
├── README.md               # Project documentation
└── LICENSE                 # Project license
```

## Installation Steps
1. **Clone the repository**:
   ```bash
   git clone <your-repository-url>
   cd MoodTunes
   ```
2. **Install dependencies**:
   Navigate to the server folder and install npm packages.
   ```bash
   cd server
   npm install
   ```
3. **Set up environment variables**:
   Copy the `.env.example` file to a new file named `.env` and fill in the required values.
   ```bash
   cp .env.example .env
   ```

## Running the Application
From the `server` directory, run one of the following commands:
- **Production mode**: `npm start` (Runs the server using Node)
- **Development mode**: `npm run dev` (Runs the server using Nodemon for auto-restarts)

The server will start on `http://localhost:3000`. Open this URL in your web browser.

## Git Workflow
See the guidelines in the original documentation or consult the project lead for branching and collaboration workflow.

## Future Features
- Full integration with the Spotify API.
- User authentication and personalized profiles.
- Saving favorite playlists.
- Responsive design improvements.
