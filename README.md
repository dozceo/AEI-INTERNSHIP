# SANKALP internship application portal

A multi-step application form for internships. Applicants sign in with Google, pick a track (Technical, Operations or Management) and get questions for that track.

- Seven guided steps, with validation on each
- Questions that change with the chosen role
- Submissions stored in Firestore, one per person, locked after sending

**Built with:** React, TypeScript, Vite, React Hook Form, Zod, Firebase.

## Run locally

```bash
npm install
npm run dev
```

To use your own Firebase project, replace `firebase-applet-config.json` and deploy `firestore.rules`. Change the admin email in the rules too.
