# Personal Portfolio (Express + MongoDB + Static Frontend)

This repo is a minimal full-stack personal portfolio demonstrating:
- Express.js backend with a REST API
- MongoDB (Mongoose) for storing projects
- Static frontend (HTML/CSS/JS) that fetches the API

Quick start

1. Install dependencies
```
npm install
```
2. Create `.env` from `.env.example` and set `MONGO_URI`
3. Run development server
```
npm run dev
```
4. Open http://localhost:5000

API
- `GET /api/projects` - list projects
- `POST /api/projects` - create project (JSON body)
- `GET /api/projects/:id` - get project
- `PUT /api/projects/:id` - update project
- `DELETE /api/projects/:id` - delete project
- `GET /api/seed` - create example projects

Deployment
- This app can be deployed to Heroku or Render. Ensure `MONGO_URI` env var is set in the hosting platform.
- For Heroku: `git push heroku main`, set config var `MONGO_URI`, buildpack will run `npm start`.

Next steps / enhancements
- Replace static frontend with React for richer UI.
- Add contact form and authentication for admin CRUD.
- Add image upload (Cloudinary or S3).

