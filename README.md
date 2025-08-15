# Restaurant Website

A modern and responsive website for a restaurant, built with React and Vite. This project serves as a foundation for a restaurant's online presence, featuring a clean navigation structure and a mobile-first design.

## Features

- **Responsive Navigation**: A navigation bar that adapts to different screen sizes.
- **Mobile-First Menu**: A functional burger menu for easy navigation on smaller devices, which slides in from the side.
- **Client-Side Routing**: Utilizes `react-router-dom` for a seamless single-page application (SPA) experience, with routes for Home, Menu, About, and more.
- **Component-Based Architecture**: Built with reusable React components for better maintainability.

## Tech Stack

- **Vite**: For a fast and modern development experience.
- **React**: For building the user interface.
- **React Router DOM**: For handling routing between pages.
- **CSS**: For custom styling of components.
- **ESLint**: For code linting and maintaining code quality.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (v20.9.0 or later is recommended)
- npm, pnpm, or yarn

### Installation

1.  Clone the repository:
    ```sh
    git clone https://github.com/your-username/restaurant-website.git
    ```
2.  Navigate to the project directory:
    ```sh
    cd restaurant-website
    ```
3.  Install the dependencies:
    ```sh
    npm install
    ```

### Running the Development Server

To start the development server with Hot Module Replacement (HMR), run:

```sh
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the URL provided by Vite in your terminal).

## Available Scripts

In the project directory, you can run:

- `npm run dev`: Runs the app in development mode.
- `npm run build`: Builds the app for production to the `dist` folder.
- `npm run lint`: Lints the project files using ESLint.
- `npm run preview`: Serves the production build locally to preview the final application.
