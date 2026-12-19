# Shefaa

A doctor booking platform where patients can search for specialists, compare experience and ratings, and reserve appointments online.

Status: Front-end completed. Back-end (Django REST API) is in progress.

## Features

- Landing page with specialties, how-it-works and testimonials sections
- Doctor search with live filtering by name, specialty and city
- Doctor details page with day and time selection
- Booking system that prevents double-booking the same time slot
- My appointments page with cancellation confirmation
- Sign up and login with form validation
- Protected routes for booking and appointments
- Fully responsive layout

## Tech Stack

- React with Vite
- Tailwind CSS
- React Router
- Lucide React icons
- Context API for authentication state

## Getting Started

    git clone https://github.com/habibaahmedwahba1212-png/shefaa.git
    cd shefaa
    npm install
    npm run dev

Then open http://localhost:5173 in your browser.

## Roadmap

- [x] Landing page
- [x] Doctor search and filtering
- [x] Booking flow
- [x] Authentication UI
- [ ] Django REST API with JWT authentication
- [ ] Doctor dashboard
- [ ] Arabic / English with RTL support
- [ ] Deployment

## Notes

Authentication and appointments are currently stored in the browser (localStorage) for demonstration purposes. They will be replaced by a real back-end and database.

## Author

Habiba Ahmed Wahba
GitHub: https://github.com/habibaahmedwahba1212-png
LinkedIn: https://linkedin.com/in/habiba-ahmed-wahba
Live demo: https://shefaa-beta.vercel.app