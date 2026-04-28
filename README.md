# 📊 Mini Analytics Dashboard

A simple, production-ready analytics dashboard built using Next.js. It fetches and visualizes post data with search and basic analytics.

---

## 🚀 Live Demo

👉 [Add your deployed link here]

---

## 🧩 Features

* 📡 Fetches posts from external API
* 🔍 Real-time search (case-insensitive)
* 📊 Analytics panel:

  * Total number of posts
  * Posts grouped by user
* ⚡ Clean and responsive UI
* ⚠️ Proper loading and error handling

---

## 🛠️ Tech Stack

* **Frontend:** Next.js (App Router)
* **Styling:** Tailwind CSS
* **Data Source:** JSONPlaceholder API
* **Deployment:** Vercel

---

## 📁 Project Structure

```
/app
  page.tsx

/components
  PostCard.jsx
  AnalyticsPanel.jsx

/lib
  api.js
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

---

### 2. Install dependencies

```
npm install
```

---

### 3. Run the development server

```
npm run dev
```

---

### 4. Open in browser

```
http://localhost:3000
```

---

## 📊 How It Works

* Fetches posts using `fetch` API
* Stores data in React state
* Filters posts based on user input
* Aggregates post counts using `reduce()` for analytics

---

## ⚠️ Trade-offs & Decisions

* Chose frontend-only architecture to reduce complexity and improve development speed
* Focused on core functionality and clean structure over adding unnecessary features
* Used simple state management for clarity and maintainability

---

## 🚧 Future Improvements

* Add pagination for large datasets
* Integrate charts for better visualization
* Add debounced search for performance optimization
* Improve accessibility (ARIA roles, keyboard navigation)

---

## 📸 Screenshots

👉 Add screenshots here (optional but recommended)

---

## 🙌 Author

Isaac John

---

## 📌 Note

This project was built as part of a technical assessment focusing on code quality, structure, and production-readiness rather than feature breadth.
