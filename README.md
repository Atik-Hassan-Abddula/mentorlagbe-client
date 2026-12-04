

# 🎓 MentorLagbe

\<p align="center">
&#x20; \<strong>Find the Right Tutor. Build a Brighter Future.\</strong>
\</p>

\<p align="center">
&#x20; A smarter way to connect students with qualified tutors.
\</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge\&logo=next.js\&logoColor=white)" alt="Next.js" />   \<img src="[https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" alt="React" />   \<img src="[https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)" alt="TypeScript" />   \<img src="[https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge\&logo=tailwind-css\&logoColor=white)" alt="Tailwind CSS" />   \<img src="[https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)" alt="MongoDB" />   \<img src="[https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge\&logo=stripe\&logoColor=white)" alt="Stripe" /> \</p>

\<p align="center">   \<a href="[https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)">     \<img src="[https://img.shields.io/badge/Live_Demo-Visit_Website-2563EB?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Live_Demo-Visit_Website-2563EB?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Live Demo" />   \</a>   \<a href="[https://github.com/Atik-Hassan-Abddula](https://github.com/Atik-Hassan-Abddula)">     \<img src="[https://img.shields.io/badge/GitHub-View_Profile-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/GitHub-View_Profile-181717?style=for-the-badge\&logo=github\&logoColor=white)" alt="GitHub Profile" />   \</a> \</p>

---

## 🌐 Live Preview

\<p align="center">   \<a href="[https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)">     \<strong>🚀 Explore MentorLagbe Live\</strong>   \</a> \</p>

**Live Website:** [https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)

**Backend API:** [https://mentor-server-ten.vercel.app](https://mentor-server-ten.vercel.app)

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
- Manage tuition-related activities.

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

| Technology   | Purpose               |
| ------------ | --------------------- |
| Next.js 16   | Frontend framework    |
| React 19     | Component-based UI    |
| TypeScript   | Type safety           |
| Tailwind CSS | Utility-first styling |
| shadcn/ui    | UI components         |
| Lucide React | Icon library          |
| Sonner       | Toast notifications   |
| Node.js      | Backend runtime       |
| Express.js   | REST API              |
| MongoDB      | Database              |
| Stripe       | Subscription payments |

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
│
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   ├── admin/
│   │   │   ├── student/
│   │   │   └── tutor/
│   │   │
│   │   ├── pricing/
│   │   ├── tuitions/
│   │   ├── payment/
│   │   ├── signup/
│   │   ├── sign-in/
│   │   ├── sign-up/
│   │   └── page.tsx
│   │
│   ├── components/
│   ├── features/
│   ├── hooks/
│   ├── lib/
│   └── types/
│
├── .env.local
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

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

Create a `.env.local` file in the root directory.

Add the environment variables required by your application.

Use the exact variable names from your project's configuration.

**Important:** Never expose private credentials or commit environment files to GitHub.

### 5. Start Development Server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

---

## 🏭 Production Build

### TypeScript Validation

```bash
npx tsc --noEmit
```

### Create Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

---

## 🗺️ Main Application Routes

| Route                | Description          |
| -------------------- | -------------------- |
| `/`                  | Landing page         |
| `/tuitions`          | Tuition listings     |
| `/tuitions/[id]`     | Tuition details      |
| `/pricing`           | Subscription plans   |
| `/sign-in`           | User sign in         |
| `/sign-up`           | User registration    |
| `/signup/student`    | Student registration |
| `/signup/tutor`      | Tutor registration   |
| `/dashboard/student` | Student dashboard    |
| `/dashboard/tutor`   | Tutor dashboard      |
| `/dashboard/admin`   | Admin dashboard      |
| `/payment/success`   | Successful payment   |
| `/payment/cancel`    | Cancelled payment    |

---

## 💳 Payment Integration

MentorLagbe integrates Stripe to support premium subscriptions.

### Payment Workflow

1. User selects a subscription plan.
2. Frontend requests a checkout session from the backend.
3. Backend creates a Stripe Checkout Session.
4. User completes the checkout through Stripe.
5. Stripe sends payment events to the backend webhook.
6. Backend verifies the webhook signature.
7. Payment records and subscription status are updated.

Payment verification and subscription updates are handled by the backend.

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

The frontend is deployed on Vercel.

\<p align="center">   \<a href="[https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)">     \<img src="[https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Deployed on Vercel" />   \</a> \</p>

**Production URL:** [https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)

**Backend URL:** [https://mentor-server-ten.vercel.app](https://mentor-server-ten.vercel.app)

---

## 👨‍💻 Developer

\<p align="center">   \<strong>ATIK HASSAN\</strong>\<br />   Junior Full-Stack Web Developer \</p>

\<p align="center">   \<a href="[https://github.com/Atik-Hassan-Abddula](https://github.com/Atik-Hassan-Abddula)">GitHub\</a>   •   \<a href="[https://www.linkedin.com/in/atik-hassan-2932a844b/](https://www.linkedin.com/in/atik-hassan-2932a844b/)">LinkedIn\</a>   •   \<a href="[https://atikhasan-portfolio.vercel.app/](https://atikhasan-portfolio.vercel.app/)">Portfolio\</a> \</p>

---

\<p align="center">
&#x20; \<strong>Learn Better. Teach Better. Grow Together.\</strong>
\</p>

\<p align="center">
&#x20; Made with ❤️ by Atik Hassan
\</p>

\<p align="center">
&#x20; © 2026 MentorLagbe. All Rights Reserved.
\</p>

