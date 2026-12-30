# DokanPulse — Frontend

**Smart POS, Real Profit & Due Tracking for Local Businesses.**

DokanPulse is a multi-tenant Retail Management SaaS designed to help small and medium-sized businesses in Bangladesh manage their daily business operations more efficiently.

The platform brings sales, inventory, customer due management, and business insights together in one centralized system.

This repository contains the **Frontend Application** of DokanPulse, built with modern web technologies to deliver a responsive, user-friendly, and bilingual experience.

> 🚧 **Project Status: In Active Development**

The frontend is currently under development. New features, improvements, and documentation will be added as the project progresses.

---

## 🎯 Project Goals

- Build a modern and responsive retail management interface.
- Provide an intuitive POS and sales management experience.
- Simplify product and inventory management.
- Track customer dues and payment history.
- Present useful business analytics and insights.
- Support multiple stores and role-based access.
- Provide a bilingual interface (Bengali and English).
- Deliver a consistent experience across desktop, tablet, and mobile devices.

---

## 🛠️ Technology Stack

### Frontend

- **Next.js** — App Router
- **React**
- **TypeScript**
- **Tailwind CSS** — Styling
- **shadcn/ui** — UI Components
- **Lucide React** — Icons
- **Motion** — Animations
- **Zustand** — State Management
- **TanStack React Query** — Server State Management
- **next-themes** — Theme Management

### Backend Integration

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication

*Backend technologies are listed to describe the overall DokanPulse system. This repository focuses on the frontend application.*

---

## 👥 User Roles

DokanPulse supports three primary user roles:

- **Super Admin:** Platform-level merchant and store approval management.
- **Merchant:** Store management, staff management, sales, inventory, and business analytics.
- **Staff:** Access to assigned store operations according to permissions.

---

## 📌 Frontend Development Progress

### 1. Project Setup & Configuration

- [x] Initial Next.js project setup
- [x] Global styling and brand theme
- [x] Font configuration
- [x] Initial frontend folder architecture
- [x] Global Bengali and English language system
- [x] Light and Dark Theme configuration

### 2. Public Homepage

- [x] Responsive Navbar
- [x] Hero Section
- [x] Features Section
- [x] About Section
- [x] Due Book Section
- [x] Roles Section
- [x] FAQ Section
- [x] Final CTA Section
- [x] Footer Section
- [x] Back to Top Button
- [x] Responsive layout improvements
- [x] Scroll-based animations and interactions

### 3. Authentication & Onboarding

- [ ] Registration Page
- [ ] Login Page
- [ ] Form Validation
- [ ] Authentication Integration
- [ ] Merchant Onboarding
- [ ] Pending Approval Experience

### 4. Demo Experience

- [ ] Demo Selection Page
- [ ] Merchant Demo Dashboard
- [ ] Staff Demo Dashboard
- [ ] Read-only Demo Experience

### 5. Dashboard

- [ ] Merchant Dashboard
- [ ] Staff Dashboard
- [ ] Dashboard Overview
- [ ] Notifications Interface
- [ ] Profile Management

### 6. POS & Sales Management

- [ ] POS Interface
- [ ] Product Search and Selection
- [ ] Cart Management
- [ ] Checkout Experience
- [ ] Sales History
- [ ] Invoice and Receipt View

### 7. Inventory Management

- [ ] Product Management
- [ ] Category Management
- [ ] Stock Management
- [ ] Low Stock Alerts
- [ ] Inventory History

### 8. Due Management

- [ ] Customer Management
- [ ] Due Book Interface
- [ ] Installment Payment Collection
- [ ] Payment History
- [ ] Due Receipts
- [ ] Due Tracking and Search

### 9. Administration

- [ ] Super Admin Dashboard
- [ ] Merchant Approval Interface
- [ ] Store Management
- [ ] User and Role Management

### 10. Finalization

- [ ] Frontend and Backend Integration Testing
- [ ] Responsive Testing
- [ ] Performance Optimization
- [ ] Accessibility Improvements
- [ ] Production Build
- [ ] Deployment

---

## 📁 Project Structure

The frontend follows a modular and feature-oriented structure.

```text
dokanpulse-frontend/
├── app/
│   ├── (public)/
│   ├── globals.css
│   └── layout.tsx
│
├── components/
│   ├── shared/
│   ├── sections/
│   └── ui/
│
├── dictionaries/
│   └── translations.ts
│
├── stores/
│
├── public/
│   └── logos/
│
├── package.json
└── README.md
```

*The structure will evolve as additional application features are implemented.*

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- pnpm

### 1. Clone the Repository

```bash
git clone https://github.com/akashsarker2478/dukan-pulse-frontend.git
```

### 2. Navigate to the Project Directory

```bash
cd dukan-pulse-frontend
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Start the Development Server

```bash
pnpm dev
```

### 5. Open in Browser

Visit:

http://localhost:3000

---

## 🌏 Target Audience

DokanPulse is designed for small and medium-sized retail businesses in Bangladesh, including:

- Grocery Stores
- Pharmacies
- Electronics Shops
- Cosmetics Stores
- Clothing Stores
- Hardware Shops

---

## 💡 Development Philosophy

DokanPulse is being developed with a focus on:

- Clean and maintainable code
- Reusable UI components
- Responsive and accessible design
- Scalable frontend architecture
- Practical business requirements
- Reliable backend integration
- User-friendly experiences

---

## 👨‍💻 Developer

**Akash Sarkar**

- GitHub: [@akashsarker2478](https://github.com/akashsarker2478)
- LinkedIn: [Akash Sarkar](https://www.linkedin.com/in/akashsarker/)

---

**DokanPulse — Making Retail Management Smarter.**

*Built as a portfolio project with a focus on solving real-world business problems through practical software development.*