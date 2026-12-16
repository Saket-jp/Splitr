# Splitr Frontend

This is the Next.js frontend for Splitr. It uses JWT authentication and calls the Express API backed by MongoDB.

## Setup

From this folder:

```bash
npm install
```

Copy `.env.example` to `.env.local`, then fill in the API URL and service credentials. See the project-level `README.md` for the complete setup guide.

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:3000`. The Express API must also be running from the sibling `backend` folder at `http://localhost:5000`.
