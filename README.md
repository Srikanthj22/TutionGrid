# LearnGrid — Tuition Discovery Platform

A clean, responsive tuition discovery frontend built with **React**, **Vite**, **Tailwind CSS v4**, and **React Router**—ready to connect directly to a **NestJS + MongoDB** (or any REST) backend.

No mock data, sample testimonials, or hardcoded demo accounts remain in the codebase.

## Connecting Your Database & Backend

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Set `VITE_API_BASE_URL` (e.g. `http://localhost:3000/api/v1`) and optional WhatsApp / social links.
3. Implement these REST endpoints in your backend (all calls live in `src/services/`):
   - `GET /tuitions` — supports query params `q`, `subject`, `classLevel`, `location`, `mode`, `status`
   - `GET /tuitions/featured?limit=4`
   - `GET /tuitions/:id` — include `restricted` (`coordinatorName`, `contactPhone`, `whatsappNumber`, `exactAddress`) only when a valid `Authorization: Bearer <token>` header is present
   - `POST /auth/register` — returns `{ accessToken, user }`
   - `POST /auth/login` — returns `{ accessToken, user }`
   - `GET /auth/me` — returns `{ user }`
   - `POST /auth/forgot-password`
   - `POST /contact`

### Expected Tuition Document Shape

```json
{
  "_id": "string",
  "code": "LG-101",
  "title": "Class 10 Mathematics",
  "subject": "Mathematics",
  "subjects": ["Mathematics"],
  "classLevel": "Class 9–10",
  "specificClass": "Class 10",
  "syllabus": "CBSE",
  "studentCount": 1,
  "location": "Jubilee Hills",
  "area": "Jubilee Hills",
  "city": "Hyderabad",
  "mode": "Offline",
  "feeDisplay": "₹9,000 / month",
  "schedule": "Mon, Wed, Fri • 5:30 PM",
  "qualificationRequired": "B.Tech / M.Sc",
  "status": "Active",
  "postedAt": "2026-12-25T10:00:00Z",
  "description": "...",
  "learningGoals": ["..."],
  "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=...",
  "restricted": {
    "coordinatorName": "...",
    "contactPhone": "...",
    "whatsappNumber": "91...",
    "exactAddress": "..."
  }
}
```

## Local Development

```bash
npm install
npm run dev
npm run build
```
