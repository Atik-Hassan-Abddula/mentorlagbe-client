

# 🎓 MentorLagbe — Client

\<p align="center">   \<strong>Find the Right Tutor. Build a Brighter Future.\</strong> \</p>

\<p align="center">   A modern tuition management platform connecting students with qualified tutors. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge\&logo=next.js)" alt="Next.js" />   \<img src="[https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge\&logo=react)" alt="React" />   \<img src="[https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)" alt="TypeScript" />   \<img src="[https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge\&logo=tailwind-css\&logoColor=white)" alt="Tailwind CSS" /> \</p>

---

## 🌐 Live Application

**Live Website:** [https://mentorlagbe-client.vercel.app](https://mentorlagbe-client.vercel.app)

## 📖 About the Project

MentorLagbe is a modern tuition management platform designed to make finding tutors and managing tuition opportunities easier.

The platform connects students who need academic support with tutors who are looking for teaching opportunities. It provides role-based dashboards, tuition management, application management, and subscription-based premium features.

The interface is built with a focus on usability, responsiveness, and a smooth user experience.

## ✨ Key Features

### 👨‍🎓 Student

- Browse available tuition opportunities.
- Search and explore tuition details.
- Apply for suitable tuition posts.
- Manage submitted applications.
- Access a personalized student dashboard.

### 👨‍🏫 Tutor

- Create and manage tuition posts.
- View student applications.
- Manage tuition opportunities.
- Access a personalized tutor dashboard.
- Upgrade to a premium subscription.

### 🛡️ Admin

- Access the admin dashboard.
- Manage users and platform activities.
- Review and manage tuition posts.
- Monitor platform transactions.

### ⚡ Platform Features

- Role-based access control.
- Responsive user interface.
- Authentication and protected routes.
- Subscription and payment integration.
- Form validation and notifications.
- Custom animated 404 page.

## 🧰 Technology Stack

| Technology        | Purpose                    |
| ----------------- | -------------------------- |
| Next.js 16        | Frontend framework         |
| React 19          | UI development             |
| TypeScript        | Type safety                |
| Tailwind CSS      | Styling                    |
| shadcn/ui         | UI components              |
| Lucide React      | Icons                      |
| Sonner            | Notifications              |
| Stripe            | Subscription payments      |
| Better Auth / JWT | Authentication integration |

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
│   │   ├── login/
│   │   ├── sign-in/
│   │   ├── sign-up/
│   │   ├── signup/
│   │   ├── pricing/
│   │   ├── tuitions/
│   │   ├── payment/
│   │   ├── not-found.tsx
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

*The structure above is a high-level overview; actual folders may vary as the project evolves.*

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd mentorlagbe-client
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

Add the frontend environment variables required by your project. Check the API configuration and existing environment setup for the exact variable names.

**Important:** Never commit secret keys or private credentials.

### 5. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## 🏗️ Production Build

Check the TypeScript code:

```bash
npx tsc --noEmit
```

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## 🗺️ Main Application Routes

| Route                | Description                  |
| -------------------- | ---------------------------- |
| `/`                  | Home page                    |
| `/tuitions`          | Browse tuition opportunities |
| `/tuitions/[id]`     | Tuition details              |
| `/pricing`           | Subscription plans           |
| `/login`             | Login                        |
| `/sign-in`           | Sign in                      |
| `/sign-up`           | Sign up                      |
| `/signup/student`    | Student registration         |
| `/signup/tutor`      | Tutor registration           |
| `/dashboard/student` | Student dashboard            |
| `/dashboard/tutor`   | Tutor dashboard              |
| `/dashboard/admin`   | Admin dashboard              |
| `/payment/success`   | Payment success              |
| `/payment/cancel`    | Payment cancellation         |

## 💳 Payment Integration

MentorLagbe integrates Stripe for subscription payments.

The client application communicates with the backend to create checkout sessions and verify payment status.

Payment verification and subscription updates must be handled securely by the backend.

## 🚀 Deployment

The frontend is deployed on Vercel.

**Live URL:** [https://mentorlagbe-client.vercel.app](https://mentorlagbe-client.vercel.app)

For production deployment:

1. Push the latest code to your Git repository.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.

## 🔐 Security Notes

- Never expose private API keys.
- Keep sensitive environment variables out of Git.
- Protect dashboard routes.
- Validate user input.
- Never trust client-side role or payment information without server verification.

## 👨‍💻 Developer

**Atik Hassan**

Junior Full-Stack Web Developer

- GitHub: [Atik-Hassan-Abddula](https://github.com/Atik-Hassan-Abddula)
- Portfolio: [atikhasan-portfolio.vercel.app](https://atikhasan-portfolio.vercel.app/)

---

\<p align="center">   Built with ❤️ for better learning opportunities. \</p>

\<p align="center">   © 2026 MentorLagbe. All rights reserved. \</p>
