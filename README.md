# MVC CRUD (User & Post) with Auth, First Admin, Image Upload

## Features
- CRUD User
- CRUD Post
- Login & Signup (JWT)
- Authentication & restrictTo (admin/user)
- Create First Admin (on server start)
- Upload Image Post (Multer to `/uploads`)
- MVC structure
- Postman Collections (User, Post, Auth)
- Rate Limit (bonus)

## Quick Start
```bash
npm i
cp .env.example .env
# edit .env if needed
npm run dev
```
Base URL (local): `http://localhost:${PORT || 5000}`

### First Admin
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`. On first boot, if no admin exists, one is created automatically.

### Postman
Import the three collections in `/postman` and set an environment with:
- `base_url` = `http://localhost:5000`
- `token` = user JWT (after login)
- `admin_token` = admin JWT (after admin login)

### Uploads
Uploaded images are served from `/uploads/<filename>`.
