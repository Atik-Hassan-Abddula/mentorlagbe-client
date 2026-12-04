# 🎓 MentorLagbe

\<p align="center">
&#x20; \<strong>Find the Right Tutor. Build a Brighter Future.\</strong>
\</p>

\<p align="center">   A smarter way to connect students with qualified tutors. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge\&logo=next.js\&logoColor=white)" alt="Next.js" />   \<img src="[https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" alt="React" />   \<img src="[https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)" alt="TypeScript" />   \<img src="[https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge\&logo=tailwind-css\&logoColor=white)" alt="Tailwind CSS" /> \</p>

\<p align="center">   \<a href="[https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)">     \<img src="[https://img.shields.io/badge/Live_Demo-Visit_Website-2563EB?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Live_Demo-Visit_Website-2563EB?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Live Demo" />   \</a>   \<a href="[https://github.com/Atik-Hassan-Abddula](https://github.com/Atik-Hassan-Abddula)">     \<img src="[https://img.shields.io/badge/GitHub-View_Profile-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/GitHub-View_Profile-181717?style=for-the-badge\&logo=github\&logoColor=white)" alt="GitHub" />   \</a> \</p>

---

## 🌐 Live Preview

\<p align="center">   \<a href="[https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)">     \<strong>🚀 Explore MentorLagbe Live\</strong>   \</a> \</p>

**Live Website:** [https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)

---

## 💡 About MentorLagbe

MentorLagbe is a modern tuition management platform that bridges the gap between students and tutors.

Finding the right tutor or the right teaching opportunity should be simple. MentorLagbe makes this possible through a centralized platform where students can discover tuition opportunities and tutors can connect with potential students.

The platform provides dedicated dashboards, tuition management, application tracking, reviews, and premium subscription functionality.

**Our mission:** Making quality education and teaching opportunities more accessible.

---

## ✨ Features & Functionalities

### 🎓 For Students

- Explore available tuition opportunities.
- View detailed tuition information.
- Apply for suitable tuition posts.
- Track submitted applications.
- Manage personal profile.
- Review accepted tutors and share feedback.

### 👨‍🏫 For Tutors

- Create and publish tuition posts.
- Manage existing tuition opportunities.
- View and review student applications.
- Track applicants.
- Manage teaching profile.
- Access premium subscription features.

### 🛡️ For Administrators

- Manage registered users.
- Monitor tuition posts.
- Manage platform activities.
- View payment transactions.
- Access administrative dashboards.

### ⚡ Additional Features

- Secure authentication and authorization.
- Role-based dashboard system.
- Responsive design for different devices.
- Stripe subscription payment integration.
- Application status management.
- Student review and rating system.
- Form validation and notifications.
- Custom animated 404 page.

---

## 🧰 Technology Stack

| Technology   | Usage                 |
| ------------ | --------------------- |
| Next.js 16   | Frontend framework    |
| React 19     | Component-based UI    |
| TypeScript   | Type safety           |
| Tailwind CSS | Styling               |
| shadcn/ui    | UI components         |
| Lucide React | Icon library          |
| Sonner       | Toast notifications   |
| Stripe       | Subscription payments |
| Node.js      | Backend runtime       |
| Express.js   | REST API              |
| MongoDB      | Database              |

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

Before getting started, make sure you have:

- Node.js installed.
- npm package manager.
- Git installed.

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

### 4. Environment Configuration

Create a `.env.local` file in the project root.

Add the environment variables required by your application. Use the exact variable names from your project configuration.

**Note:** Never expose private credentials or commit environment files to GitHub.

### 5. Run Development Server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

---

## 🏭 Production Build

TypeScript validation:

```bash
npx tsc --noEmit
```

Create optimized production build:

```bash
npm run build
```

Start production server:

```bash
npm run start
```

---

## 🗺️ Main Routes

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

## 💳 Payment System

MentorLagbe uses Stripe for subscription payments.

**Payment process:**

1. User selects a subscription plan.
2. Backend creates a Stripe Checkout Session.
3. User completes checkout through Stripe.
4. Stripe sends payment events to the backend.
5. Backend verifies webhook signatures.
6. Payment records and subscription status are updated.

Payment verification and subscription updates are handled by the backend.

---

## 🚀 Deployment

The frontend is deployed using Vercel.

\<p align="center">
&#x20; \<a href="[https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)">
&#x20;   \<img src="[https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Deployed_on-Vercel-black?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Deployed on Vercel" />
&#x20; \</a>
\</p>

**Production URL:** [https://mentor-teal-nine.vercel.app/](https://mentor-teal-nine.vercel.app/)

---

## 🔒 Security

- Keep sensitive environment variables private.
- Validate incoming user data.
- Protect authenticated routes.
- Implement role-based authorization.
- Verify payment status on the server.
- Never expose private API credentials.

---

## 👨‍💻 Developer

\<p align="center">
&#x20; \<strong>Atik Hassan\</strong>\<br/>
&#x20; Junior Full-Stack Web Developer
\</p>

\<p align="center">
&#x20; \<a href="[https://github.com/Atik-Hassan-Abddula](https://github.com/Atik-Hassan-Abddula)">GitHub\</a> •
&#x20; \<a href="[https://www.linkedin.com/in/atik-hassan-2932a844b/](https://www.linkedin.com/in/atik-hassan-2932a844b/)">LinkedIn\</a> •
&#x20; \<a href="[https://atikhasan-portfolio.vercel.app/](https://atikhasan-portfolio.vercel.app/)">Portfolio\</a>
\</p>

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
