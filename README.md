# MedConnect – Virtual Healthcare System

A **frontend-only** React application for a virtual healthcare platform. Built for academic review and portfolio showcase. No backend; uses mock data and simulated flows.

---

## Tech Stack

- **React** (Vite)
- **React Router DOM**
- **Tailwind CSS** (v4)
- **Context API** (role-based auth)
- **React Icons**
- Mobile-first responsive design

---

## Installation

```bash
# Clone or navigate to project
cd medconnect

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Build

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

---

## User Roles (Mock Login)

| Role        | Use case                          |
|------------|------------------------------------|
| **Admin**  | Dashboard, user management, stats, settings |
| **Doctor** | Appointments, consultation, diagnosis, prescriptions |
| **Patient**| Book appointments, doctors, records, lab reports, prescriptions, video consultation |
| **Pharmacist** | Orders, medicine details |

On **Login** or **Register**, choose a role and submit (no real credentials). You are redirected to the role-specific dashboard.

---

## Project Structure

```
src/
├── components/
│   ├── ui/          # Button, Modal, StatusBadge
│   ├── cards/       # StatCard, AppointmentCard
│   ├── tables/      # DataTable
│   └── navbar/      # TopNavbar, Sidebar
├── layouts/         # DashboardLayout, PublicLayout
├── pages/
│   ├── admin/       # Dashboard, Users, Statistics, Settings
│   ├── doctor/      # Dashboard, Appointments, Consultation, Diagnosis, Prescription
│   ├── patient/     # Dashboard, Book, Doctors, Records, Lab, Prescriptions, Video
│   └── pharmacist/  # Dashboard, Orders, Medicine Details
├── routes/          # ProtectedRoute, router config
├── context/         # AuthContext
├── data/            # Mock JSON-style data
└── assets/
```

---

## Deploy on Vercel

1. **Push the project to GitHub** (if not already).
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **Add New Project** and import your repository.
4. **Root Directory:** leave as is or set to the folder that contains `package.json` (e.g. `medconnect` if the repo root is the parent).
5. **Build settings** (usually auto-detected):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy**. Vercel will build and give you a URL.

### Using Vercel CLI

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# From project root (medconnect/)
vercel
```

Follow the prompts; your app will be built and deployed.

---

## Notes

- **No backend:** All data is mock. Login/register only set the selected role and redirect.
- **Protected routes:** Dashboard routes require login and the correct role.
- **Responsive:** Layouts and components use Tailwind `sm:`, `md:`, `lg:`, `xl:` for mobile, tablet, and desktop.

---

## License

Academic / portfolio use.
