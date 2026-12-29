# Mohd Hifzan — Software Engineer Portfolio

A clean, modern, recruiter-focused personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **React Router**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization Guide

All personal details, projects, skills, education, achievements, and certifications are separated into clean data modules inside `src/data/`:

- **Profile, email, photo, contact endpoint, Developer Snapshot**: `src/data/profile.js`
- **Education**: `src/data/education.js`
- **Technical skills** (note: `Java` is commented out until confirmed as proficient): `src/data/skills.js`
- **Projects**: `src/data/projects.js`
- **Achievements**: `src/data/achievements.js`
- **Certifications & Continuous Learning**: `src/data/certifications.js`

### Adding Your Resume PDF
1. Place your actual PDF at `public/resume/Mohd_Hifzan_Resume.pdf`.
2. Both the **View Resume** (`/resume` embedded PDF viewer) and **Download Resume** buttons automatically detect the PDF and verify its `Content-Type` header.

### Adding Your Profile Photo
1. Place your portrait inside `src/assets/images/profile.jpg` (or `.webp`).
2. Import it in `src/data/profile.js` and assign it to `photoUrl`.

### Enabling the Contact Form Backend
1. Copy `.env.example` to `.env`.
2. Set `VITE_CONTACT_ENDPOINT` to your Formspree or backend API endpoint URL.
3. Until configured, the form validates inputs locally and honestly states that no message was sent.

### Setting Your Email Address
Update `email` and set `isEmailConfigured: true` in `src/data/profile.js`.
