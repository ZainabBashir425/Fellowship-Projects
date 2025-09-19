# Team Directory App

A simple React + TypeScript + Vite + Tailwind CSS application to manage and view your team members.

## 📖 Overview
The Team Directory App displays a list of team members as cards (with name, role, email, and avatar).  
You can:
- Add new users
- Search by name or role
- Sort by name or role
- Mark/unmark favorites (star icon)
- View favorites at the top of the list

## 🗂 Data Storage
- Some initial users are stored in **`src/data/users.ts`**.
- When you add new users using the **Add User** dialog, they are **only stored in the application state** (memory) and **will disappear on page reload**.
- This happens because the app does not currently write back to `users.ts` or a database.  

## ⚙️ Tech Stack
- **React** (UI components)
- **TypeScript** (static typing)
- **Vite** (fast dev build tool)
- **Tailwind CSS** (styling)

## 🚀 Features
- Display users in responsive cards.
- Add new users via dialog form.
- Search users by name or role.
- Sort users A–Z, Z–A, or by role.
- Mark users as favorites — favorites appear at the top.
- Reusable components: **Card**, **Button**, **SearchBar**, **Dropdown**.

