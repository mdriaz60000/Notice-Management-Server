# Notice Management Server

A RESTful API server for managing notices with support for different notice types, target audiences, and status management.

## Project Overview

This is a backend server application built with Node.js and Express.js that provides API endpoints for creating and managing notices. The system supports various notice types (General, Holiday & Event, HR & Policy Update, IT System Maintenance, Warning/Disciplinary, Emergency/Urgent) and can target specific departments, teams, or individuals. Notices can be published, unpublished, or saved as drafts with support for attachments.

**Live Link:** [https://notice-management-server.vercel.app/](https://notice-management-server.vercel.app/)

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js v5.1.0
- **Database:** MongoDB (via Mongoose v8.19.3)
- **Environment Variables:** dotenv v17.2.3
- **CORS:** cors v2.8.5
- **Development Tool:** nodemon v3.1.10

## Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd notice-management-server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Create a `.env` file in the root directory
   - Add the required environment variables (see ENV Variable Instructions below)

4. **Run the application**
   
   For development (with auto-reload):
   ```bash
   npm run dev
   ```
   
   For production:
   ```bash
   npm start
   ```

5. **Verify the server is running**
   - The server will start on the port specified in your `.env` file (default: 5000)
   - Visit `http://localhost:5000` to see the "Hello World!" message

## ENV Variable Instructions

Create a `.env` file in the root directory of the project with the following variables:

```env
PORT=5000
DATABASE_URL=mongodb+srv://notice-management:Co5w6mAcWcE3il5i@cluster0.c6fbz7w.mongodb.net/Notice-Management?retryWrites=true&w=majority&appName=Cluster0
```

### Environment Variables Explained:

- **PORT**: The port number on which the server will run (default: 5000)
- **DATABASE_URL**: MongoDB connection string for the Notice-Management database

### Important Notes:

- Never commit your `.env` file to version control
- Make sure `.env` is included in your `.gitignore` file
- For production deployments (like Vercel), set these environment variables in your hosting platform's dashboard

## API Endpoints

### Base URL
- **Local:** `http://localhost:5000/api/v1`
- **Production:** `https://notice-management-server.vercel.app/api/v1`

### Available Endpoints

- **POST** `/api/v1/create-notice` - Create a new notice
- **GET** `/api/v1/notice` - Get all notices
- **GET Single** `/api/v1/notice/id` - Get Single notices
- **UPDATE** `/api/v1/notice/id`, body:`{"status": "Unpublished"/"Published"}` - Update notices

## Project Structure

```
notice-management-server/
├── src/
│   ├── app.js                 # Express app configuration
│   ├── server.js              # Server entry point
│   └── app/
│       ├── config/
│       │   └── index.js       # Configuration (env variables)
│       ├── modules/
│       │   ├── notice/
│       │   │   ├── notice.controller.js
│       │   │   ├── notice.model.js
│       │   │   ├── notice.routes.js
│       │   │   └── notice.service.js
│       │   └── test/
│       └── utils/
│           └── global-error.js
├── package.json
├── vercel.json                # Vercel deployment configuration
└── .env                       # Environment variables (not in repo)
```

## Deployment

This project is configured for deployment on Vercel. The `vercel.json` file contains the necessary configuration for serverless deployment.

## License

ISC

