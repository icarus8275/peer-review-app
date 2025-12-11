# Quick Start Guide

Get your Peer Review application up and running in 10 minutes!

## Prerequisites

- Node.js installed (download from [nodejs.org](https://nodejs.org))
- A Firebase account (free at [firebase.google.com](https://firebase.google.com))

## Step 1: Install Dependencies (2 minutes)

Open your terminal in the project folder and run:

```bash
npm install
```

## Step 2: Set Up Firebase (5 minutes)

### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name it (e.g., "peer-review")
4. Click through the setup (disable Analytics if you want)
5. Click "Create project"

### Enable Firestore

1. Click "Firestore Database" in the left sidebar
2. Click "Create database"
3. Select "Start in production mode"
4. Choose a location
5. Click "Enable"

### Set Security Rules

1. Go to "Rules" tab in Firestore
2. Paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

3. Click "Publish"

### Get Configuration

1. Click the gear icon (⚙️) > "Project settings"
2. Scroll to "Your apps" section
3. Click the Web icon (`</>`)
4. Register your app with a nickname
5. Copy the `firebaseConfig` values

## Step 3: Configure Environment (1 minute)

Create a `.env` file in your project root:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Replace the values with your actual Firebase config.

## Step 4: Run the App (1 minute)

```bash
npm run dev
```

Open your browser to `http://localhost:3000`

## Step 5: Create Your First Course (1 minute)

1. Select "Professor" role
2. Enter any access code (e.g., "PROF123") - you'll use this to login
3. Click "Login"
4. In Student Management tab, add some students
5. In Group Management tab, create a group and assign students

## Step 6: Test Student View

1. Open a new incognito/private window
2. Select "Student" role
3. Enter a student name (must match one you added)
4. Enter the same access code
5. Select a group and submit a review!

## That's It!

Your peer review system is now running! 🎉

## Next Steps

- **Customize**: Edit `src/constants/rubric.js` to modify the rubric
- **Style**: Update CSS variables in `src/index.css`
- **Deploy**: Follow `DEPLOYMENT.md` to deploy to Vercel/Netlify
- **WordPress**: See `README.md` for WordPress integration options

## Common Issues

**"Invalid access code"**
- Make sure you're using the same code for professor and student login
- Access codes are case-sensitive

**"Student information not found"**
- Ensure the student name exactly matches what the professor entered
- Names are case-sensitive

**Firebase errors**
- Double-check your `.env` file values
- Make sure Firestore is enabled
- Verify security rules are published

**Changes not showing up**
- Refresh the page
- Check Firebase Console to see if data is being written

## Getting Help

- Check the browser console (F12) for error messages
- Review `README.md` for detailed documentation
- Check `FIREBASE_SETUP.md` for Firebase-specific issues
- Verify all steps above were completed

## Testing Checklist

- [ ] Professor can login with access code
- [ ] Professor can add students
- [ ] Professor can create groups
- [ ] Student can login with name and access code
- [ ] Student can see their group
- [ ] Student can submit a peer review
- [ ] Professor can see review results
- [ ] Average scores calculate correctly

Happy reviewing! 📝

