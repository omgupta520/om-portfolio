# Om Gupta MERN Portfolio

A clean MERN portfolio using Vite + React + Tailwind CSS on the frontend and Express + MongoDB on the backend.

## Folder Structure

```txt
om-portfolio-complete/
├─ client/
└─ server/
```

## Run Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

```txt
http://localhost:5173
```

## Run Backend

Open a second terminal:

```bash
cd server
npm install
```

Create `.env` inside the `server` folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/om_portfolio
CLIENT_URL=http://localhost:5173
```

Then run:

```bash
npm run dev
```

Backend runs at:

```txt
http://localhost:5000
```

## Important

Do not run `npm install` from the root folder. Run it separately inside `client` and `server`.

This project uses Tailwind CSS v3 for stable compatibility with the included config.
