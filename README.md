# Job Onyango - MERN Developer Portfolio

A modern, high-performance portfolio website built for MERN stack developers. This project features a sleek dark mode design, responsive layout, and interactive components to showcase your skills and projects effectively.

![Portfolio Preview](https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80)

## 🚀 Features

-   **Modern Tech Stack**: Built with React 19, TypeScript, and Vite for blazing fast performance.
-   **Responsive Design**: Fully responsive layout that looks great on mobile, tablet, and desktop.
-   **Dark Mode Aesthetic**: Premium dark theme designed for developer portfolios.
-   **Interactive UI**: Smooth animations using Framer Motion.
-   **Easy Customization**: Centralized data file (`src/data/portfolio.ts`) for easy content updates.
-   **SEO Friendly**: Semantic HTML structure.

## 🛠️ Tech Stack

-   **Frontend Framework**: [React](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v3)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/my-portfolio.git
    cd my-portfolio
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Build for production**
    ```bash
    npm run build
    ```

## 📝 Customization

All content is managed in a single file for convenience. To update the portfolio with your own information:

1.  Open `src/data/portfolio.ts`.
2.  Update the `personal` object with your name, title, bio, and social links.
3.  Modify the `skills` array to reflect your technical expertise.
4.  Update the `projects` array with your own work.

### Changing Images
-   **Profile Image**: Update the placeholder in `src/components/About.tsx`.
-   **Project Images**: Update the `image` URL in the `projects` array in `src/data/portfolio.ts`.

## 🚀 Deployment

This project is optimized for deployment on platforms like Vercel, Netlify, or GitHub Pages.

### Vercel (Recommended)
1.  Push your code to a GitHub repository.
2.  Import the project into Vercel.
3.  Vercel will automatically detect Vite and configure the build settings.
4.  Click **Deploy**.

## 🤝 Contributing

Contributions are welcome! If you find a bug or want to add a feature, please open an issue or submit a pull request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
