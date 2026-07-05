<div align="center">

# 💬 Yaaron Chat

### A clean, WhatsApp-inspired chat board built with Node.js, Express, MongoDB, and EJS

[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-9.x-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![EJS](https://img.shields.io/badge/EJS-Templates-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)](https://ejs.co/)
[![License](https://img.shields.io/badge/License-ISC-2b7a78?style=for-the-badge)]()

</div>

---

## ✨ Overview

Yaaron Chat is a small full-stack messaging board that lets you create, read, update, and delete chat messages stored in MongoDB. It uses Express for routing, EJS for server-side rendering, and a lightweight custom UI to present conversations in a clean feed.

The app is intentionally simple and practical: a sticky top bar, card-based chat previews, inline validation, flash messages for success states, and a seeded dataset you can load with one script.

---

## 🔥 Highlights

- 📝 Create a new chat with a sender, recipient, and message
- 🧭 View all chats in a chronological-looking feed
- ✏️ Edit any existing message
- 🗑️ Delete messages with confirmation
- 🎭 Server-rendered pages using EJS
- 🗄️ MongoDB persistence through Mongoose
- ⚡ Flash feedback for actions like create, update, and delete
- ✅ Form validation for required fields, whitespace, and length limits
- 🌱 Seed script for quickly populating demo data

---

## 🛠️ Tech Stack

| Layer                | Technology                     |
| -------------------- | ------------------------------ |
| Runtime              | Node.js                        |
| Framework            | Express.js                     |
| Database             | MongoDB                        |
| ODM                  | Mongoose                       |
| Templating           | EJS                            |
| Session / Flash      | express-session, connect-flash |
| HTTP Method Override | method-override                |
| Styling              | Custom CSS                     |

---

## ⚙️ How It Works

The application stores chats in MongoDB using a `Chat` model with these fields:

- `from` - sender name, required, max 30 characters
- `to` - recipient name, required, max 30 characters
- `msg` - message text, required, max 100 characters
- `created_at` - timestamp for the message

Main behavior:

- 🏠 `/` redirects to `/chats`
- 💬 `/chats` shows all chat records
- ➕ `/chats/new` renders the create form
- 📩 `POST /chats` validates and saves a new message
- 🖊️ `/chats/:id/edit` renders the edit form
- 🔁 `PUT /chats/:id` updates the message body
- 🚫 `DELETE /chats/:id` removes the chat

---

## 🗂️ Project Structure

```text
Backend_06 (MongoDB with Express)/
├── ExpressError.js
├── index.js
├── init.js
├── package.json
├── package-lock.json
├── models/
│   └── chat.js
├── public/
│   ├── script.js
│   └── style.css
└── views/
    ├── edit.ejs
    ├── index.ejs
    ├── new.ejs
    └── includes/
        ├── footer.ejs
        └── header.ejs
```

---

## 🚀 Setup

### 🧩 Prerequisites

- Node.js 18 or newer
- npm
- A running MongoDB database

### 📦 Install Dependencies

```bash
npm install
```

### 🔐 Environment Variables

Create a `.env` file in the project root with your MongoDB connection string:

```env
MONGO_URL=mongodb://127.0.0.1:27017/your-database-name
```

### 🌱 Seed Demo Data

Load the sample chats into the database:

```bash
node init.js
```

### ▶️ Start the App

```bash
node index.js
```

Open the app in your browser:

```text
http://localhost:8080/chats
```

---

## 🧭 Routes

| Method | Route             | Description                    |
| ------ | ----------------- | ------------------------------ |
| GET    | `/`               | Redirects to the chat feed     |
| GET    | `/chats`          | Renders all chats              |
| GET    | `/chats/new`      | Opens the create chat form     |
| POST   | `/chats`          | Saves a new chat               |
| GET    | `/chats/:id/edit` | Opens the edit form for a chat |
| PUT    | `/chats/:id`      | Updates the message text       |
| DELETE | `/chats/:id`      | Deletes a chat                 |

`PUT` and `DELETE` are handled with `method-override` because HTML forms only support `GET` and `POST`.

---

## 🎨 UI Notes

The interface uses a simple editorial layout with:

- 📌 a sticky navigation bar
- 💠 rounded message cards
- 💬 a WhatsApp-style message bubble
- ✅ success toasts after create, update, and delete actions
- 🔢 client-side character counting in the form
- 🔒 disabled submit button until required fields are filled

---

## 🧪 Validation Rules

The server rejects invalid payloads before saving:

- all fields are required
- blank spaces are not allowed
- `from` and `to` must be 30 characters or fewer
- `msg` must be 100 characters or fewer

These checks are enforced in addition to Mongoose schema validation.

---

## 🌿 Demo Data

`init.js` contains a set of sample conversations, including names like Rohan, Priya, Arjun, and Tony Stark. Running the seed script is the fastest way to see the UI populated immediately after setup.

---

## 📝 Notes

- 🔔 The app uses `express-session` and `connect-flash` for user feedback messages.
- 🧠 The main server entry point is `index.js`.
- 🧩 The empty `public/script.js` file is present for future client-side enhancements.

---

## 👤 Author

<div align="center">

### Priyanshu Raj

Builder of small, opinionated full-stack projects that feel lightweight, readable, and a little bit alive.

<table>
    <tr>
        <td align="center">🧑‍💻</td>
        <td>Likes clean routes, simple server-rendered UI, and code that is easy to revisit after a long break.</td>
    </tr>
    <tr>
        <td align="center">💡</td>
        <td>Believes a good project README should feel like a quick walkthrough, not a wall of instructions.</td>
    </tr>
    <tr>
        <td align="center">🛠️</td>
        <td>Builds with practical tools, focused scope, and a preference for clarity over unnecessary complexity.</td>
    </tr>
</table>

<p><strong>Powered by curiosity, iteration, and a lot of tiny improvements.</strong></p>

</div>
