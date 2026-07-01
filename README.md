# Social Media Auto Uploader

MVP full-stack app for preparing image or video uploads for Instagram, TikTok,
YouTube, and Facebook.

The first version saves uploaded media through a Node.js + Express backend and
simulates social media publishing because real platform APIs require OAuth.

## Run the app

Backend:

```bash
cd backend
npm install
npm run dev
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.
Backend runs on `http://localhost:4000`.

## API

`POST /upload`

Accepts `multipart/form-data`:

- `media`: image or video file
- `caption`: text caption
- `platforms`: JSON array with platform names

Uploaded files are saved in `backend/uploads`.
