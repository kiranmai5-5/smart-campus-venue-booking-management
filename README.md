# Smart Campus Venue Booking Portal

A role-based campus venue booking frontend for Aditya Institute of Technology and Management (AITAM), using **Firebase Authentication and Cloud Firestore** for user authentication and profile lookup.

## Features

- Separate sign-in portals for Staff/Faculty, Approver, and Administrator.
- Firebase Authentication email/password sign-in.
- Role verification using each signed-in user's `profiles/{uid}` Firestore document.
- Venue discovery and booking request interface.
- Approver workflow with requester details.
- Individual notification interface in the application.
- Responsive HTML/CSS/JavaScript frontend.

## Technology

- HTML, CSS, and vanilla JavaScript
- Firebase Authentication
- Cloud Firestore
- Firebase Hosting (optional)

## Repository structure

```text
smart-campus-venue-booking-firebase/
├── index.html
├── firebase-connection.js
├── firestore.rules
├── firebase.json
├── README.md
└── assets/
    └── aitam-campus-photo.webp
```

## Firebase setup

### 1. Create or open your Firebase project

Open https://console.firebase.google.com/ and select your existing project.

The supplied `firebase-connection.js` is configured for the Firebase project already present in the source you provided. If you use a different Firebase project, replace the `firebaseConfig` values with that project's Web App configuration.

### 2. Enable Authentication

In Firebase Console:

1. Open **Authentication → Sign-in method**.
2. Enable **Email/Password**.
3. Create the required user accounts in **Authentication → Users**.

### 3. Create profile documents

In **Firestore Database**, create a collection named `profiles`.

For every Authentication user, create a document whose document ID is exactly that user's Authentication UID.

Example:

```text
profiles
  └── FIREBASE_AUTH_UID
      ├── full_name: "Example Staff Member"
      ├── role: "staff"
      ├── department: "Computer Science"
      └── phone: "..."
```

Supported role values in this application should match the frontend role checks:
- `staff`
- `approver`
- `administrator`

The role selected on the login screen does not grant permissions. The role in the authenticated user's Firestore profile is authoritative. Create or change approver/administrator profiles only through a trusted administrative process.

### 4. Configure Firestore Security Rules

Review `firestore.rules` and publish it in **Firestore Database → Rules**.

These starter rules allow a signed-in user to read only their own profile document. They deny all client writes and all access to other collections by default. This is intentionally restrictive.

**Important:** Do not loosen these rules just to make the UI work. Before using shared booking data, design and test collection-specific rules for bookings, notifications, venues, arrangements, and audit logs. Validate access using separate staff, approver, and administrator test accounts.

### 5. Run locally

Do not open `index.html` directly using `file://`. Serve the folder over HTTP.

With Python installed:

```bash
python -m http.server 8000
```

Open http://localhost:8000.

### 6. Deploy with Firebase Hosting (optional)

Install the Firebase CLI, sign in, and select your Firebase project:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy
```

The included `firebase.json` configures the repository root as the static hosting directory and points Firestore to `firestore.rules`. Review hosting settings before deployment.

## Current implementation limitation

Firebase Authentication and Firestore profile lookup are connected through `firebase-connection.js`. However, in the supplied frontend, booking requests and in-app notification data are still stored in browser `localStorage`, not written to shared Firestore collections.

Consequences:
- Booking data is local to the browser/device.
- Approvers using another browser/device will not automatically see staff requests.
- Notifications are not reliably delivered across user accounts or devices.
- The Firestore rules intentionally deny access to unimplemented collections.

Therefore, this repository is prepared for GitHub and Firebase-based authentication, but it is **not yet a complete production-ready multi-user booking backend**. The next development step is to migrate bookings and notifications to Firestore and implement tested role-based security rules.

## Security notes

- Never add Firebase Admin SDK service-account JSON files, private keys, or server credentials to this repository.
- Firebase Web App configuration is designed to be included in client applications; it is not a substitute for Firestore Security Rules.
- Restrict the Firebase API key to the intended services/domains where appropriate.
- Configure authorized domains in Firebase Authentication.
- Test all roles and data access before public launch.

## Branding and image

The repository includes the campus image supplied for this project. Confirm you have permission to publish the institution's branding and photograph publicly.

## License

No license is included. Add a license only after deciding how others may use, modify, and redistribute this project.
