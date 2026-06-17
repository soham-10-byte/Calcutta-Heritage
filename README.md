<div align="center">

# 🏛️ The Calcutta Heritage

### *Experience the Timeless Charm of Kolkata*

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![License](https://img.shields.io/badge/License-MIT-gold?style=for-the-badge)](LICENSE)

> *Where every street tells a story — and every dawn feels like poetry on old paper.*

</div>

---

## 🌆 Overview

**The Calcutta Heritage** is a beautifully crafted heritage tourism website dedicated to showcasing the timeless soul of Kolkata — The City of Joy. Built with a vintage, sepia-toned aesthetic, the platform guides travelers through colonial walks, river cruises, cultural festivals, and authentic local experiences.

Whether you're drawn to the grandeur of Victoria Memorial, the rhythm of tram bells on College Street, or the spiritual warmth of Durga Puja — this site brings it all to life.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 **Home Page** | Hero slideshow, featured highlights, experience cards with parallax hover effects, gallery, and guest testimonials |
| 📖 **About Page** | Brand story, core values (Authenticity, Sustainability, Connection), and team ethos |
| 🗺️ **Tours Page** | Curated tour showcase, embedded video memories, journey cards with immersive backgrounds |
| 🖼️ **Gallery Page** | Full photo gallery with a React-powered lightbox — click any frame to immerse yourself |
| 📬 **Contact Page** | Info cards, contact form with success state, and an embedded Google Maps location |
| 📅 **Booking Page** | Full booking form with tour selection, date picker, guest count, and a confirmation screen |
| 📌 **Social Bookmark Panel** | Slide-in panel with Facebook, Instagram, YouTube & WhatsApp links |
| 🔝 **Back to Top Button** | Smooth-scroll button that appears on scroll |
| 📱 **Responsive Design** | Mobile-first layout with hamburger navigation for all screen sizes |
| 🎞️ **AOS Animations** | Scroll-triggered animations throughout the site using Animate On Scroll |

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 8](https://vite.dev/)
- **Routing:** [React Router DOM v7](https://reactrouter.com/)
- **Animations:** [AOS (Animate On Scroll)](https://michaelanis.github.io/AOS/)
- **Icons:** [Font Awesome 6](https://fontawesome.com/)
- **Fonts:** [Playfair Display + Poppins](https://fonts.google.com/) via Google Fonts
- **Styling:** Vanilla CSS with custom design tokens and glassmorphism effects

---

## 📁 Project Structure

```
Calcutta-Heritage/
└── react-app/
    ├── public/
    │   ├── img/               # All image assets
    │   └── favicon.svg
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx     # Sticky navbar with scroll + mobile menu
    │   │   ├── Footer.jsx     # Footer with links, social icons, back-to-top
    │   │   └── Sections.jsx   # Reusable sections (Hero, Gallery, CTA, etc.)
    │   ├── pages/
    │   │   ├── Home.jsx       # Landing page
    │   │   ├── About.jsx      # About the brand
    │   │   ├── Tours.jsx      # Tour packages & video memories
    │   │   ├── Gallery.jsx    # Photo gallery with lightbox
    │   │   ├── Contact.jsx    # Contact form + Google Maps
    │   │   └── Booking.jsx    # Tour booking form
    │   ├── App.jsx            # Root component with routing
    │   ├── main.jsx           # React entry point
    │   └── index.css          # Global styles & design system
    ├── index.html             # HTML shell
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/soham-10-byte/Calcutta-Heritage.git

# 2. Navigate into the project
cd Calcutta-Heritage/react-app

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 📸 Pages at a Glance

| Page | Route | Highlights |
|---|---|---|
| Home | `/` | Hero slideshow, parallax cards, AOS animations |
| About | `/about` | Brand story, values, purpose section |
| Tours | `/tours` | Video memories grid, journey cards |
| Gallery | `/gallery` | 9-image grid with lightbox viewer |
| Contact | `/contact` | Form + embedded Google Maps |
| Booking | `/booking` | Full tour booking with confirmation |

---

## 🎨 Design Highlights

- **Vintage Aesthetic** — Sepia tones, grain textures, and warm color palette inspired by old Kolkata
- **Playfair Display** typography for headings — evoking heritage & elegance
- **Glassmorphism cards** — subtle backdrop-blur effects for a premium feel
- **Smooth AOS animations** — fade-up, zoom-in, and slide effects on scroll
- **Parallax hover effects** — experience cards respond to mouse movement
- **Hero slideshow** — auto-transitioning full-screen backgrounds

---

## 🗺️ Routes

```
/           → Home
/about      → About
/tours      → Tours
/gallery    → Gallery
/contact    → Contact
/booking    → Booking
```

---

## 📦 Dependencies

```json
{
  "react": "^19.2.6",
  "react-dom": "^19.2.6",
  "react-router-dom": "^7.18.0",
  "aos": "^2.3.4"
}
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute.

---

<div align="center">

Made with ❤️ for **Kolkata — The City of Joy**

*"The soul of this city lies in its people — every face tells a story."*

</div>
