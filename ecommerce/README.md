# VibeIt.LK E-Commerce Platform

A modern, high-performance web application built for a premium shopping experience. This project provides a robust, responsive storefront featuring a custom component architecture, integrated cart management, and seamless order connectivity through WhatsApp and direct calling.

## 🚀 Technologies Used
- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Styling**: Modular Vanilla CSS with a custom Tailwind-like utility class system integrated directly into the build.
- **State Management**: React Context API (`AppContext.js`)

## ✨ Key Features
- **Responsive Layouts**: Designed to perfectly adapt from mobile devices to ultrawide desktop screens utilizing a robust grid-based layout structure.
- **Smart Product Filtering**: Real-time Search and Category filtering without reloading the page.
- **Dynamic Cart System**: Fully functional slide-out Cart modal capable of handling quantities, total calculation, and state perseverance.
- **Smart Recommendations**: Automatic suggested products displayed when quick-viewing an item.
- **Direct Order Integrations**: 
  - **WhatsApp Order Flow**: Generates customized, pre-filled WhatsApp messages for users based on the product they selected.
  - **Direct Calling**: One-click dial action buttons for instant phone support.
- **Premium UI/UX**: Hover-lift component animations, smooth transitions, scalable modal overlays, and consistent clean design logic.

## 📂 Project Structure
```text
src/
├── assets/        # Static files and images
├── components/
│   ├── layout/    # Navbar, Footer
│   ├── products/  # ProductCard, grids, grids systems
│   └── cart/      # Cart sidebar and state overlay
├── context/       # AppContext.jsx (Core State Management)
├── data/          # Application placeholder models & categories
├── pages/         # Home, Products, About, AdminDashboard route views
├── styles/        # CSS architecture
│   ├── utilities.css  # Responsive generic utility classes
│   ├── components.css # Structural component styling
│   ├── variables.css  # CSS custom properties (colors, radius, shadows)
│   ├── animations.css # Transitions and keyframe animations
│   └── index.css      # Base application styling
├── App.jsx        # Routing Initialization
└── main.jsx       # DOM mount and StrictMode wrapper
```

## 🛠️ Getting Started

### Prerequisites
Make sure you have Node.js installed (v18 or higher recommended).

### Installation
1. Navigate into your project directory.
2. Install the required dependencies:
```bash
npm install
```

### Running the Development Server
To start the local Vite development server:
```bash
npm run dev
```
The application will usually be available at `http://localhost:5173`. 

### Building for Production
To bundle the application via Vite for deployment:
```bash
npm run build
```
You can preview the built files locally with:
```bash
npm run preview
```

## 🧑‍💻 Contributing / Editing
- **CSS Architecture**: When modifying styles, favor using the existing classes laid out in `styles/utilities.css`. If modifying a specific widget's style strictly, adjust `styles/components.css`. 
- **Theming**: Core theme colors, fonts, border radii, and shadows are configured in `styles/variables.css`.

## 📄 License
This application is proprietary to VibeIt.LK.
