# Walledge MongoDB and Authentication Setup

1. Create a MongoDB Atlas database and copy its connection string.
2. Copy `.env.example` to `.env`.
3. Set `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `FRONTEND_URL`.
4. Seed the administrator:

   ```powershell
   npm run seed:admin
   ```

5. Start both applications:

   ```powershell
   npm run dev:server
   npm run dev
   ```

Default seed credentials (change through environment variables before production):

- Email: `admin@walledge.in`
- Password: `Walledge@Admin2026`

Customer URLs:

- `/signup`
- `/login`
- `/account`

Admin URL:

- `/admin/login`
