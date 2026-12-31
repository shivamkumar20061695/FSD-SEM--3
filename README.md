# 🍽️ Restaurant Menu & Order Management System

A full-stack web application where customers can view the menu, add food to a cart and place orders, while the admin manages menu items and tracks orders.

> **FSD Mini Project** · B.Tech CSE (Data Science), Semester III · ABES Engineering College

## 📌 Problem Statement

- Taking orders by hand can cause mistakes.
- Customers cannot easily see the full menu.
- Changing prices or availability by hand is hard.
- Staff find it hard to track many orders and check their status.

## ✨ Features

### Customer side
- Home page and food categories
- Search and filter food items
- View food details and prices
- Add or remove items in the cart
- Place an order
- View order summary and status

### Admin side
- Admin login and dashboard
- Add, edit and delete food items (CRUD)
- Change price and availability
- View customer orders
- Update order status

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | HTML | Page structure |
| Frontend | CSS | Colors and styling |
| Frontend | Bootstrap | Ready-made, mobile-friendly design |
| Frontend | JavaScript | Interactivity |
| Frontend | React.js | Component-based screens |
| Backend | Node.js | Handles menu and order requests |

## 🔄 How It Works

**Customer flow**

```mermaid
flowchart LR
    A[Open website] --> B[View menu] --> C[Select food] --> D[Add to cart]
    D --> E[Review cart] --> F[Place order] --> G[React sends request]
    G --> H[Node.js processes order] --> I[Status updated] --> J[Customer sees status]
```

**Admin flow**

```mermaid
flowchart LR
    A[Admin login] --> B[Dashboard] --> C[Manage menu] --> D[View orders] --> E[Update order status]
```

## 🎯 Expected Outcomes

- An easy-to-use digital menu
- Faster, better-organized orders with fewer manual mistakes
- Simple menu updates and better order tracking
- Hands-on full-stack development with React and Node.js

## 👤 Author

**Shivam Kumar**
Section CSE-DS-C, Department of CSE (Data Science)
ABES Engineering College
