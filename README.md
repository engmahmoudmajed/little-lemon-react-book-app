# Little Lemon Restaurant - Table Booking App

A modern, responsive web application for the Little Lemon restaurant, built with React and Vite. This app allows customers to make table reservations online.

## 🚀 Features

- **Interactive Booking Form** - Reserve tables with date, time, number of guests, and occasion selection
- **Dynamic Time Slots** - Available reservation times update based on selected date
- **Form Validation** - HTML5 validation ensures all required fields are filled
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Accessible** - ARIA labels and semantic HTML for screen reader compatibility
- **Unit Tests** - Comprehensive test coverage with Vitest

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v16 or higher)
- **npm** (v7 or higher)

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd little-lemon-react-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🏃 Running the App

### Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## 🧪 Testing

### Run Tests

Execute all tests once:

```bash
npm run test
```

### Watch Mode

Run tests in watch mode (re-runs on file changes):

```bash
npm run test:watch
```

### Test Coverage

The app includes unit tests for:

- Navigation and routing functionality
- Booking form rendering
- Form field validation
- User interaction flows

## 📁 Project Structure

```
little-lemon-react-app/
├── src/
│   ├── components/       # React components
│   │   ├── Header.jsx    # Hero section with CTA
│   │   ├── Nav.jsx       # Navigation bar
│   │   ├── Main.jsx      # Main routing component
│   │   ├── Menu.jsx      # Menu/specials section
│   │   ├── Footer.jsx    # Footer component
│   │   ├── Booking.jsx   # Booking page wrapper
│   │   ├── BookingForm.jsx         # Reservation form
│   │   └── ConfirmedBooking.jsx   # Confirmation page
│   ├── images/           # Image assets
│   ├── App.jsx          # Root component
│   ├── App.css          # Main styles
│   ├── App.test.jsx     # Unit tests
│   └── main.jsx         # Entry point
├── public/              # Static assets
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
└── vite.config.js      # Vite configuration
```

## 🎨 Key Technologies

- **React 19** - UI framework
- **React Router 7** - Client-side routing
- **Vite 7** - Build tool and dev server
- **Vitest** - Unit testing framework
- **SweetAlert2** - Beautiful alert modals

## ♿ Accessibility Features

- Semantic HTML elements (`<header>`, `<nav>`, `<main>`, `<footer>`)
- ARIA labels on interactive elements
- Proper label associations with form inputs
- Keyboard navigation support
- Screen reader compatible

## 📱 Responsive Design

The app is fully responsive and tested on:

- Desktop (1920px+)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## 🔍 Form Validation

The booking form includes:

- **Required field validation** - All fields must be filled
- **Date validation** - Must select a future date
- **Guest count validation** - Between 1-10 guests
- **Time slot validation** - Must select an available time

## 🐛 Known Issues / Edge Cases

- Time slots are generated using a seeded random function based on date
- Form resets after successful submission
- Navigation handled by React Router for SPA experience

## 📝 License

This project is created as part of the Meta Front-End Developer Certificate program.

## 👨‍💻 Author

Created for the Little Lemon Restaurant capstone project.

## 🙏 Acknowledgments

- Meta Front-End Developer Certificate Program
- React documentation and community
- Vite and Vitest teams
