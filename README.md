<div align="center">

<h1>
  <img src="./public/assests/mentorLagbe.png" alt="MentorLagbe logo" width="60" align="absmiddle" />
  MentorLagbe
</h1>

**Find Your Perfect Mentor Today**

[🌐 Live Demo](https://your-live-url.vercel.app) 

</div>

---

## 📖 Project Purpose

**MentorLagbe**  is a tuition platform that connects teachers with tuition opportunities. Teachers crates tuition posts, and applications are tracked and reviewed from a dashboard. Students can apply for the tutions from browse-tutions and manage their applicatios from the dashboard . Moreover , Admins can approved / reject a tution post , see transactions stats , change user's role from admin panel .
Basically here we are replacing scattered messages and manual follow-ups with one organised workflow

## 🌐 Live URL

👉 **https://your-live-url.vercel.app**


## 🔗 Repositories

- **Frontend:** [MentorLagbe Client](https://github.com/farian2006/mentorlagbe-client.git)
- **Backend:** [MentorLagbe Server](https://github.com/farian2006/mentorlagbe-server.git)


## ✨ Key Features

- 🔑 **Secure authentication** powered by Better Auth
- 📝 **Tuition posts** that teachers can apply to
- 🧑‍🏫 **Teacher|Student|Admin dashboard** to manage their  activity
- ✅ **Application management** with a clear table and approve / reject status
- 💳 **Online payments** through Stripe
- 🎨 **Clean, consistent UI** built with shadcn/ui and Lucide icons

## 🛠️ Tech Stack

| Layer          | Technology              |
| -------------- | ----------------------- |
| Frontend       | Next.js, React, TypeScript  |
| Backend       | Node.js , Express.js |
| Database       | MongoDB                 |
| Authentication | Better Auth             |
| Payments       | Stripe                  |
| UI             | shadcn/ui, Lucide React |

## 📦 NPM Packages

| Package | Purpose |
| ------- | ------- |
| [`next`](https://www.npmjs.com/package/next) | React framework for the app |
| [`better-auth`](https://www.npmjs.com/package/better-auth) | Authentication and session management |
| [`@better-auth/mongo-adapter`](https://www.npmjs.com/package/@better-auth/mongo-adapter) | MongoDB adapter for Better Auth |
| [`mongodb`](https://www.npmjs.com/package/mongodb) | Official MongoDB Node.js driver |
| [`stripe`](https://www.npmjs.com/package/stripe) | Server-side payment processing |
| [`lucide-react`](https://www.npmjs.com/package/lucide-react) | Icon library |
| [`shadcn`](https://www.npmjs.com/package/shadcn) | CLI for adding shadcn/ui components |

## 🚀 Getting Started

### Prerequisites

- Node.js (current LTS) and npm
- A MongoDB database (local or Atlas)
- A Stripe account with test API keys

### Installation

```bash
git clone https://github.com/farian2006/your-repo-name.git
cd your-repo-name
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_random_secret
BETTER_AUTH_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_xxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxx
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🤝 Contributing

Contributions are welcome. Fork the repository, create a feature branch and open a pull request.

## 👨‍💻 Author

**Farian Tazwar**

[GitHub](https://github.com/farian2006) · [LinkedIn](https://linkedin.com/in/fariantazwar2005)

---

<div align="center">

⭐ If you like this project, give it a star!

</div>