<div align="center">

<img src="./public/homePage.png" alt="Book Vibe Home Page" width="100%" />

# 📚 Book Vibe

A modern book discovery and reading-list web application built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **DaisyUI**.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-10b981?style=for-the-badge&logo=vercel&logoColor=white)](YOUR_LIVE_WEBSITE_URL)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Source_Code-0f172a?style=for-the-badge&logo=github&logoColor=white)](https://github.com/arpachy/book-vibe-nextjs)

</div>

---

## 🌐 Live Preview
👉 **https://smart-book-vibes-ztru.vercel.app/**

---

## ✨ Features

* **Curated Book Library:** Browse books with category badges, ratings, tags, page counts, and publication years.
* **Dynamic Book Details:** Dedicated `/Books/[bookId]` pages for exploring full book reviews and metadata.
* **Read Books & Wishlist Shelves:** Organize your collection in a clean tabbed interface (`/listedBook`).
* **Smart Sorting:** Sort your Read Books and Wishlist by **Rating**, **Number of Pages**, or **Published Year**.
* **Duplicate Prevention & Feedback:** Prevents adding the same book twice with instant toast notifications (`react-toastify`).
* **Persistent State:** Automatically saves your Read Books and Wishlist to `localStorage` via a strongly typed React Context (`BooksContext`).
* **Resilient UI:** Styled with a deep slate (`#0f172a`) to cool mist gradient, emerald accents, and `"No Cover"` image fallbacks for broken external cover links.

## 🛠️ Tech Stack

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS & DaisyUI
* **State Management:** React Context API + `localStorage`
* **Notifications:** React Toastify

## 📁 Project Structure

```text
smart-book-vibes/
│
├── public/
│   └── (Static assets and images)
│
├── src/
│   ├── app/
│   │   ├── Books/
│   │   │   └── [bookId]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── listedBook/
│   │   │   └── page.tsx
│   │   │
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   └── (Reusable UI components)
│   │
│   ├── context/
│   │   └── (Books Context)
│   │
│   └── types/
│       └── (TypeScript interfaces)
│
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```
## 🚀 Run Locally

```bash
# Clone the repository
git clone [https://github.com/arpachy/book-vibe-nextjs.git](https://github.com/arpachy/book-vibe-nextjs.git)

# Navigate into the folder
cd book-vibe-nextjs

# Install dependencies
npm install

# Start the development server
npm run dev
