# 📇 Simple Card Sync
![Preview do Projeto](./src/assets/tela-cartao.png)

A professional, dynamic, and responsive digital business card generator built with **React**, **TypeScript**, and **Tailwind CSS**. This project allows users to create, customize, and instantly export their business cards with a real-time preview.

## 🚀 Features

* **Real-Time Editing:** See changes instantly as you type your name, role, and contact info.
* **Photo Management:** Profile picture upload with size validation (max 1MB) and easy removal.
* **Dynamic Theming:** Seamless color switching to match your brand identity.
* **Data Persistence:** Built with `localStorage`, ensuring your data stays safe even if you refresh the page.
* **Multi-Format Export:**
    * **PNG Download:** High-quality image export (2x pixel ratio) for digital sharing.
    * **Print Ready:** Specialized CSS (`@media print`) for clean physical printing.
* **Mobile-First Design:** Fully optimized for Desktop and Mobile (iOS/Android), including specific fixes for mobile browser quirks.

## 🛠️ Tech Stack

* **React 18** (Vite)
* **TypeScript** (Strong typing for scalable code)
* **Tailwind CSS** (Modern utility-first styling)
* **html-to-image** (DOM-to-Image conversion)
* **Lucide React** (Consistent iconography)

## 📦 Local Installation

1.  Clone the repository:
    ```bash
    git clone [https://github.com/rebecafloriano/simple-card-sync.git](https://github.com/rebecafloriano/simple-card-sync.git)
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Expose to local network (for mobile testing):
    ```bash
    npm run dev -- --host
    ```

## ⚙️ Deployment

This project is automatically deployed via **GitHub Actions**. Any push to the `main` branch triggers the build process and updates the live site on GitHub Pages.

> **Check it out live:** [rebecafloriano.github.io/simple-card-sync/](https://rebecafloriano.github.io/simple-card-sync/)

---
Developed by **Rebeca Erdman** 