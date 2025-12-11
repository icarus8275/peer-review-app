# Troubleshooting Guide

## Students Not Being Added / Data Not Saving

If bulk add or individual student add is not working, follow these steps:

### Step 1: Check Browser Console

1. Open browser (Chrome/Edge)
2. Press **F12** to open Developer Tools
3. Click **Console** tab
4. Look for any red error messages
5. Common errors:
   - `FirebaseError: Missing or insufficient permissions`
   - `CORS error`
   - `Network error`

### Step 2: Verify Firebase Firestore Rules

**This is the most common issue!**

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **peer-review-app-b7d39**
3. Click **Firestore Database** in left menu
4. Click **Rules** tab
5. Make sure your rules look like this:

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

6. Click **Publish** button
7. Wait for "Rules published" confirmation

### Step 3: Check Firestore Database

1. In Firebase Console > Firestore Database
2. Click **Data** tab
3. You should see collections: `courses`, `students`, `groups`, `reviews`
4. If you don't see any collections, it means data is not being written

### Step 4: Restart Development Server

After publishing Firestore rules:

1. Stop the server (Ctrl+C in terminal)
2. Restart:
```powershell
npm run dev
```

3. Refresh your browser (Ctrl+F5 for hard refresh)

### Step 5: Test Step-by-Step

**Create a course:**
1. Select "Professor"
2. Select "Create New Course"
3. Course Name: `Test Course`
4. Click "Generate" for access code
5. Click "Create Course & Login"
6. **Check browser console for errors**

**Add a student:**
1. In Student Management tab
2. Type one name: `Test Student`
3. Click "Add"
4. **Check console for errors**
5. Go to Firebase Console > Firestore > Data
6. Look for `students` collection
7. Should see the student there

### Common Issues & Solutions

#### Issue: "Missing or insufficient permissions"

**Solution:**
- Firestore rules not published
- Go to Firestore > Rules > Publish
- Make sure rules allow `read, write: if true`

#### Issue: Students added but don't show in list

**Solution:**
- Hard refresh browser (Ctrl+F5)
- Check Firebase Console to verify data is there
- Check browser console for errors

#### Issue: "Failed to create course"

**Solution:**
- Access code might already exist
- Try a different access code
- Check browser console for specific error

#### Issue: Nothing happens when clicking buttons

**Solution:**
- Check `.env` file exists and has correct values
- Restart dev server
- Clear browser cache

#### Issue: Firestore "permission-denied" error

**Solution:**
Run this command to verify rules:

1. Firebase Console > Firestore > Rules
2. Copy this EXACT text:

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

3. Click **Publish**
4. Wait 10-30 seconds for rules to propagate

### Step 6: Enable Firestore Database (If Not Done)

If you see "Firestore is not enabled":

1. Firebase Console > Firestore Database
2. Click **Create database**
3. Select **Start in production mode**
4. Choose location (closest to you)
5. Click **Enable**
6. Go to Rules tab and set rules as above

### Step 7: Check Network Tab

If still not working:

1. Open Developer Tools (F12)
2. Click **Network** tab
3. Try adding a student
4. Look for failed requests (red)
5. Click on failed request
6. Check **Response** tab for error message

### Debugging Checklist

- [ ] `.env` file exists in project root
- [ ] `.env` has all 6 VITE_FIREBASE_* variables
- [ ] Firestore Database is enabled in Firebase Console
- [ ] Firestore Rules are published (allow read, write: if true)
- [ ] Development server is running
- [ ] Browser shows no console errors
- [ ] Hard refresh browser (Ctrl+F5)
- [ ] Try adding one student manually first
- [ ] Check Firebase Console > Firestore > Data for the data

### Still Not Working?

**Create a test to isolate the issue:**

1. Open browser console (F12)
2. Paste this code in Console tab:

```javascript
// Test Firebase connection
import { collection, addDoc } from 'firebase/firestore';
import { db } from './src/firebase/config';

const testData = {
  test: 'Hello Firebase',
  timestamp: new Date()
};

addDoc(collection(db, 'test'), testData)
  .then(() => console.log('✅ Firebase works!'))
  .catch(error => console.error('❌ Firebase error:', error));
```

If you see errors, share them for further help.

### Quick Fix for Most Issues

90% of problems are solved by:

1. **Publishing Firestore Rules**:
   - Firebase Console > Firestore > Rules
   - Set to allow all read/write
   - Click **Publish**

2. **Restart everything**:
   ```powershell
   # Stop server (Ctrl+C)
   npm run dev
   ```
   - Hard refresh browser (Ctrl+F5)

3. **Clear browser cache**:
   - Press Ctrl+Shift+Delete
   - Clear cached images and files
   - Clear for "All time"
   - Click "Clear data"

### Contact Information

If none of these solutions work:
1. Take screenshot of browser console errors
2. Check Firebase Console > Firestore > Data to see if data exists
3. Verify `.env` file has correct values (no quotes, no spaces)

The issue is almost always Firestore security rules not being published!

