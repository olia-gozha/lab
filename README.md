# React + Vite + Tailwind CSS + Firebase

A modern web application starter with React, Vite, Tailwind CSS, and Firebase integration.

## Tech Stack

- **React** - A JavaScript library for building user interfaces
- **Vite** - Next generation frontend tooling with lightning-fast HMR
- **Tailwind CSS** - A utility-first CSS framework for rapid UI development
- **Firebase** - Backend-as-a-Service platform for authentication, database, and storage

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up Firebase configuration:
   - Create a `.env` file in the root directory
   - Copy the contents from `.env.example`
   - Replace the values with your Firebase project credentials

### Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select an existing one
3. Navigate to Project Settings > General
4. Under "Your apps", click on the web icon to create a web app
5. Copy the Firebase configuration values to your `.env` file

### Running the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── config/
│   │   └── firebase.js      # Firebase configuration and initialization
│   ├── assets/              # Static assets (images, icons, etc.)
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles with Tailwind directives
├── public/                  # Public static files
├── .env.example             # Environment variables template
└── tailwind.config.js       # Tailwind CSS configuration
```

## Available Firebase Services

The Firebase configuration (`src/config/firebase.js`) exports:

- `auth` - Firebase Authentication
- `db` - Firestore Database
- `storage` - Firebase Storage
- `app` - Firebase App instance

### Example Usage

```javascript
import { auth, db } from './config/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { collection, addDoc } from 'firebase/firestore';

// Authentication example
await signInWithEmailAndPassword(auth, email, password);

// Firestore example
await addDoc(collection(db, 'users'), {
  name: 'John Doe',
  email: 'john@example.com'
});
```

## Tailwind CSS

Tailwind CSS is configured and ready to use. You can start using Tailwind utility classes in your components right away.

## Learn More

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Firebase Documentation](https://firebase.google.com/docs)

## License

MIT
