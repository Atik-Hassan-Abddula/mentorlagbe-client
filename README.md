# 🎓 MentorLagbe — Client

<p align="center">
  <strong>Find the Right Tutor. Build a Brighter Future.</strong>
</p>

<p align="center">
  A modern tuition management platform connecting students with qualified tutors.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active-success?style=flat-square" alt="Project Status" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?style=flat-square&logo=vercel" alt="Vercel" />
</p>

---

## 🌐 Live Application

**Live Website:** https://mentorlagbe-client.vercel.app

## 📖 About the Project

MentorLagbe is a modern tuition management platform designed to make finding tutors and managing tuition opportunities easier.

The platform connects students who need academic support with tutors who are looking for teaching opportunities. It provides role-based dashboards, tuition management, application management, and subscription-based premium features.

The interface focuses on usability, responsiveness, accessibility, and a smooth user experience.

## ✨ Key Features

### 👨‍🎓 Student Dashboard
- Browse available tuition opportunities.
- Search and explore tuition details.
- Apply for suitable tuition posts.
- Manage submitted applications.
- View application status.
- Access a personalized student dashboard.

### 👨‍🏫 Tutor Dashboard
- Create and manage tuition posts.
- View student applications.
- Review applicants.
- Manage tuition opportunities.
- Access a personalized tutor dashboard.
- Upgrade to a premium subscription.

### 🛡️ Admin Dashboard
- Manage registered users.
- Review and manage tuition posts.
- Monitor platform transactions.
- Access administrative features.

### ⚡ Platform Features
- Role-based access control.
- Responsive user interface.
- Authentication and protected routes.
- Subscription and payment integration.
- Form validation and notifications.
- Student review and rating functionality.
- Custom animated 404 page.

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Frontend framework |
| React 19 | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Lucide React | Icons |
| Sonner | Notifications |
| Stripe | Subscription payments |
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

*This is a high-level overview. Actual folders may vary as the project evolves.*

## 🚀 Getting Started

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

Create a `.env.local` file in the project root.

Add the frontend environment variables required by your application.

Use the exact variable names from your project configuration.

**Important:** Never commit secret keys or private credentials.

### 5. Start the Development Server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

## 🏗️ Production Build

Check TypeScript:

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

| Route | Description |
|---|---|
| `/` | Home page |
| `/tuitions` | Browse tuition opportunities |
| `/tuitions/[id]` | Tuition details |
| `/pricing` | Subscription plans |
| `/login` | Login |
| `/sign-in` | Sign in |
| `/sign-up` | Sign up |
| `/signup/student` | Student registration |
| `/signup/tutor` | Tutor registration |
| `/dashboard/student` | Student dashboard |
| `/dashboard/student/my-applications` | Student applications |
| `/dashboard/tutor` | Tutor dashboard |
| `/dashboard/tutor/applicants` | Tutor applicants |
| `/dashboard/tutor/my-tuitions` | Tutor tuition management |
| `/dashboard/tutor/post-tuition` | Create tuition post |
| `/dashboard/admin` | Admin dashboard |
| `/dashboard/admin/users` | User management |
| `/dashboard/admin/tuitions` | Tuition management |
| `/dashboard/admin/transactions` | Transaction management |
| `/payment/success` | Payment success |
| `/payment/cancel` | Payment cancellation |

## 💳 Payment Integration

MentorLagbe integrates Stripe for subscription payments.

The client application communicates with the backend to create checkout sessions and verify payment status.

Payment verification and subscription updates are handled securely by the backend.

## 🚀 Deployment

The frontend is deployed on Vercel.

**Production URL:** https://mentorlagbe-client.vercel.app

### Deployment Steps

1. Push the latest code to your Git repository.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.
5. Verify the production website.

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

<p align="center">
  Built with ❤️ for better learning opportunities.
</p>

<p align="center">
  © 2026 MentorLagbe. All rights reserved.
</p>
