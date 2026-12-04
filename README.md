

# 🎓 MentorLagbe

<p align="center">
  **Find the Right Tutor. Build a Brighter Future.**
</p>

<p align="center">
  A smarter way to connect students with qualified tutors.
</p>

<p align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)

</p>

<p align="center">

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-2563EB?style=for-the-badge&logo=vercel&logoColor=white)](https://mentor-teal-nine.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-View_Profile-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Atik-Hassan-Abddula)

</p>

---

## 🌐 Live Preview

**Live Website:** https://mentor-teal-nine.vercel.app/

**Backend API:** https://mentor-server-ten.vercel.app

---

## 💡 About MentorLagbe

MentorLagbe is a modern tuition management platform designed to connect students with qualified tutors.

Finding the right tutor or the right teaching opportunity should be simple. MentorLagbe provides a centralized platform where students can discover tuition opportunities and tutors can connect with potential students.

The platform includes dedicated dashboards, tuition management, application tracking, reviews, and premium subscription functionality.

**Our Mission:** Making quality education and teaching opportunities more accessible.

---

## ✨ Features & Functionalities

### 🎓 Student Features

- Explore available tuition opportunities.
- View detailed tuition information.
- Apply for suitable tuition posts.
- Track submitted applications.
- Manage personal profiles.
- Review accepted tutors and share feedback.
- Access a personalized student dashboard.

### 👨‍🏫 Tutor Features

- Create and publish tuition posts.
- Manage existing tuition opportunities.
- View student applications.
- Track applicants and application statuses.
- Manage teaching profiles.
- Access premium subscription features.

### 🛡️ Admin Features

- Manage registered users.
- Monitor tuition posts.
- Manage platform activities.
- View payment transactions.
- Access administrative dashboards.

### ⚡ Additional Features

- Secure authentication and authorization.
- Role-based dashboard system.
- Responsive user interface.
- Stripe subscription payment integration.
- Application status management.
- Student review and rating system.
- Form validation and notifications.
- Custom animated 404 page.

---

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Frontend framework |
| React 19 | Component-based UI |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| shadcn/ui | UI components |
| Lucide React | Icon library |
| Sonner | Toast notifications |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| Stripe | Subscription payments |

---

## 🏗️ Application Architecture

```text
                 ┌──────────────────────┐
                 │      MentorLagbe     │
                 │    Next.js Client    │
                 └──────────┬───────────┘
                            │
                            │ REST API
                            ▼
                 ┌──────────────────────┐
                 │    Express Server    │
                 │    Business Logic    │
                 └──────────┬───────────┘
                            │
                ┌───────────┴───────────┐
                ▼                       ▼
        ┌──────────────┐        ┌──────────────┐
        │   MongoDB    │        │    Stripe    │
        │   Database   │        │   Payments   │
        └──────────────┘        └──────────────┘
```

---

## 📂 Project Structure

```text
mentorlagbe-client/
│
├── public/
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── admin/
│   │   │   ├── student/
│   │   │   └── tutor/
│   │   ├── pricing/
│   │   ├── tuitions/
│   │   ├── payment/
│   │   ├── signup/
│   │   ├── sign-in/
│   │   ├── sign-up/
│   │   └── page.tsx
│   ├── components/
│   ├── features/
│   ├── hooks/
│   ├── lib/
│   └── types/
├── .env.local
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd mentorlagbe-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root.

Add the environment variables required by your application. Use the exact variable names from your project configuration.

**Important:** Never expose private credentials or commit environment files to GitHub.

### 5. Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🏭 Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## 🗺️ Main Application Routes

| Route | Description |
|---|---|
| `/` | Landing page |
| `/tuitions` | Tuition listings |
| `/tuitions/[id]` | Tuition details |
| `/pricing` | Subscription plans |
| `/sign-in` | User sign in |
| `/sign-up` | User registration |
| `/signup/student` | Student registration |
| `/signup/tutor` | Tutor registration |
| `/dashboard/student` | Student dashboard |
| `/dashboard/tutor` | Tutor dashboard |
| `/dashboard/admin` | Admin dashboard |
| `/payment/success` | Successful payment |
| `/payment/cancel` | Cancelled payment |

---

## 💳 Payment Integration

MentorLagbe integrates Stripe to support premium subscriptions.

### Payment Workflow

1. User selects a subscription plan.
2. Frontend requests a checkout session from the backend.
3. Backend creates a Stripe Checkout Session.
4. User completes checkout through Stripe.
5. Stripe sends payment events to the backend webhook.
6. Backend verifies the webhook signature.
7. Payment records and subscription status are updated.

---

## 🔐 Security

- Keep sensitive environment variables private.
- Validate incoming user data.
- Protect authenticated routes.
- Implement role-based authorization.
- Verify payment status on the server.
- Verify Stripe webhook signatures.
- Never expose private API credentials.

---

## 🚀 Deployment

**Frontend:** https://mentor-teal-nine.vercel.app/

**Backend:** https://mentor-server-ten.vercel.app

[![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)](https://mentor-teal-nine.vercel.app/)

---

## 👨‍💻 Developer

<p align="center">
  **ATIK HASSAN**<br/>
  Junior Full-Stack Web Developer
</p>

<p align="center">
  [GitHub](https://github.com/Atik-Hassan-Abddula) •
  [LinkedIn](https://www.linkedin.com/in/atik-hassan-2932a844b/) •
  [Portfolio](https://atikhasan-portfolio.vercel.app/)
</p>

---

<p align="center">
  **Learn Better. Teach Better. Grow Together.**
</p>

<p align="center">
  Made with ❤️ by Atik Hassan
</p>

<p align="center">
  © 2026 MentorLagbe. All Rights Reserved.
</p>

