# JogaApp Technologies Pvt. Ltd. Fullstack Website

A full working **Node.js + Express + React + Vite** website starter for **JogaApp Technologies Pvt. Ltd.**

## Stack
- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- Styling: Separated CSS files
- Features: Mobile responsive navbar, scroll reveal animation, premium landing page sections, contact API

## Project structure
```txt
jogaapp-fullstack-rebuilt/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── components/
│       ├── layout/
│       ├── pages/
│       ├── styles/
│       ├── App.jsx
│       ├── data.js
│       └── main.jsx
└── server/
    ├── package.json
    ├── server.js
    └── routes/
        └── contactRoutes.js
```

## Run frontend
```bash
cd client
npm install
npm run dev
```

## Run backend
```bash
cd server
npm install
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

## Notes
- Update company details in `client/src/data.js`
- Update SEO meta tags in `client/index.html`
- Update contact API logic in `server/routes/contactRoutes.js`
