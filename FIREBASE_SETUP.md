# Firebase Setup Guide

This guide will walk you through setting up Firebase for the Peer Review application.

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter a project name (e.g., "peer-review-app")
4. Click "Continue"
5. (Optional) Enable Google Analytics
6. Click "Create project"

## Step 2: Enable Firestore Database

1. In your Firebase project, click "Firestore Database" in the left menu
2. Click "Create database"
3. Choose "Start in production mode"
4. Select a Cloud Firestore location (choose closest to your users)
5. Click "Enable"

## Step 3: Set Up Firestore Security Rules

1. In Firestore Database, go to the "Rules" tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Courses collection
    match /courses/{courseId} {
      allow read, write: if true;
    }
    
    // Students collection
    match /students/{studentId} {
      allow read, write: if true;
    }
    
    // Groups collection
    match /groups/{groupId} {
      allow read, write: if true;
    }
    
    // Reviews collection
    match /reviews/{reviewId} {
      allow read, write: if true;
    }
  }
}
```

3. Click "Publish"

**Note**: These rules allow open access for simplicity. For production, implement proper authentication and authorization.

## Step 4: Get Firebase Configuration

1. Click the gear icon next to "Project Overview"
2. Select "Project settings"
3. Scroll down to "Your apps"
4. Click the Web icon (`</>`) to register a web app
5. Enter an app nickname (e.g., "peer-review-web")
6. Click "Register app"
7. Copy the configuration object that looks like:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

## Step 5: Configure Your Application

1. In your project root, create a `.env` file
2. Add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

3. Save the file

**Important**: Never commit the `.env` file to Git. It's already in `.gitignore`.

## Step 6: Create Firestore Indexes (Optional but Recommended)

For better query performance, create these indexes:

1. Go to Firestore Database > Indexes tab
2. Create the following composite indexes:

**For students:**
- Collection: `students`
- Fields: `courseId` (Ascending), `name` (Ascending)
- Query scope: Collection

**For groups:**
- Collection: `groups`
- Fields: `courseId` (Ascending)
- Query scope: Collection

**For reviews:**
- Collection: `reviews`
- Fields: `courseId` (Ascending), `revieweeId` (Ascending)
- Query scope: Collection

Firebase will usually prompt you to create these automatically when needed.

## Step 7: Test the Connection

1. Start your development server:
```bash
npm run dev
```

2. Try creating a course through the professor interface
3. Check Firebase Console > Firestore Database to see if the data appears

## Firestore Data Structure

Your database will have 4 main collections:

```
courses/
  {courseId}/
    - name: "Course Name"
    - accessCode: "ABC123"
    - createdAt: timestamp

students/
  {studentId}/
    - courseId: "reference to course"
    - name: "Student Name"
    - createdAt: timestamp

groups/
  {groupId}/
    - courseId: "reference to course"
    - name: "Group Name"
    - studentIds: ["id1", "id2", ...]
    - createdAt: timestamp

reviews/
  {reviewId}/
    - courseId: "reference to course"
    - groupId: "reference to group"
    - reviewerId: "reference to student"
    - reviewerName: "Name"
    - revieweeId: "reference to student"
    - revieweeName: "Name"
    - scores: {
        team_meetings: 4,
        facilitates_contributions: 3,
        ...
      }
    - totalScore: 20
    - comment: "Optional comment"
    - submittedAt: timestamp
```

## Security Considerations

### For Production Deployment:

1. **Implement Authentication**:
   - Add Firebase Authentication
   - Create user accounts for professors
   - Implement student verification

2. **Update Security Rules**:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Only authenticated users can read/write
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
    
    // Or implement role-based access control
    match /courses/{courseId} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.role == 'professor';
    }
  }
}
```

3. **Protect API Keys**:
   - Use environment variables
   - Never expose in client-side code
   - Consider using Firebase App Check

## Backup and Export

### Export Data to CSV

To export peer review data:

1. Use Firebase Admin SDK or
2. Use a cloud function to generate reports
3. Or manually export from Firestore Console

### Backup Firestore

1. Go to Firestore Database
2. Click on "Import/Export" tab
3. Set up regular automated backups

## Troubleshooting

### "Permission Denied" Errors
- Check your Firestore security rules
- Verify the `.env` file is configured correctly
- Ensure Firestore is enabled in Firebase Console

### Data Not Appearing
- Check browser console for errors
- Verify Firebase configuration in `.env`
- Check Network tab in DevTools for failed requests

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf .vite`
- Check for missing dependencies

## Cost Considerations

Firebase offers a generous free tier:
- **Firestore**: 50K reads, 20K writes, 20K deletes per day
- **Storage**: 1 GB
- **Data Transfer**: 10 GB/month

For most classroom use cases, this should be sufficient. Monitor usage in Firebase Console.

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Queries](https://firebase.google.com/docs/firestore/query-data/queries)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)

