# Team Work - Peer Review Application

A comprehensive web application for managing student peer reviews in team-based courses. This application allows professors to create courses, manage students and groups, while students can evaluate their teammates using a standardized rubric.

## Features

### For Professors
- **Course Management**: Create courses with unique access codes
- **Student Management**: Add students individually or in bulk
- **Group Management**: Create and manage student groups
- **Review Analytics**: View average scores and detailed review history for each student
- **Real-time Data**: All changes sync in real-time via Firebase

### For Students
- **Group Selection**: Select their group to begin peer reviews
- **Structured Evaluation**: Rate teammates across 5 categories using a 4-point scale
- **Optional Comments**: Provide additional feedback
- **Automatic Scoring**: Total scores calculated automatically

## Rubric Structure

The application uses a standardized Team Work rubric with 5 categories (20 points total):

1. **Contributes to Team Meetings** (4 points)
2. **Facilitates the Contributions of Team Members** (4 points)
3. **Individual Contributions Outside of Team Meetings** (4 points)
4. **Fosters Constructive Team Climate** (4 points)
5. **Responds to Conflict** (4 points)

Each category has 4 scoring levels:
- **Capstone**: 4 points
- **Milestone**: 3 points
- **Milestone**: 2 points
- **Benchmark**: 1 point

## Technology Stack

- **Frontend**: React 18 with Vite
- **Backend**: Firebase (Firestore Database)
- **Routing**: React Router DOM
- **Styling**: Custom CSS with CSS Variables
- **Hosting**: Vercel/Netlify (recommended)

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### 1. Clone the Repository

```bash
cd "d:\5. App Dev\peer review web"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable Firestore Database:
   - Go to Firestore Database
   - Click "Create database"
   - Start in **production mode**
   - Choose a location close to your users

4. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll down to "Your apps"
   - Click "Web" and register your app
   - Copy the Firebase configuration

### 4. Environment Configuration

1. Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

2. Replace the placeholders with your actual Firebase configuration values

### 5. Firestore Security Rules

In Firebase Console, go to Firestore Database > Rules and set:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to all documents (adjust based on your security needs)
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**Note**: For production, implement proper security rules based on user authentication.

### 6. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage Guide

### For Professors

1. **Login**: Select "Professor" role and enter the access code
2. **Create Course** (First time):
   - Navigate to Student Management tab
   - You'll need to create a course first using the Course Management component
   - Generate an access code or create a custom one
   
3. **Add Students**:
   - Use the Student Management tab
   - Add students individually or use bulk add (one name per line)

4. **Create Groups**:
   - Navigate to Group Management tab
   - Enter group name and select students
   - Each group can have multiple students

5. **View Results**:
   - Navigate to Review Results tab
   - See average scores for each student
   - View detailed review history

### For Students

1. **Login**: 
   - Select "Student" role
   - Enter your name (must match the name registered by professor)
   - Enter the access code provided by your professor

2. **Select Group**:
   - Choose your group from the available groups
   - You'll see all group members except yourself

3. **Submit Review**:
   - Select a teammate from the dropdown
   - Rate them on each of the 5 categories
   - Add optional comments
   - Submit the review

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Import your repository
4. Add environment variables in Vercel dashboard:
   - Go to Settings > Environment Variables
   - Add all VITE_FIREBASE_* variables

5. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://www.netlify.com/)
3. Import your repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add environment variables in Netlify dashboard
6. Deploy!

## WordPress Integration

To integrate with your WordPress site:

### Option 1: Direct Link
Add a link in your WordPress menu or page:
```html
<a href="https://your-app-url.vercel.app">Peer Review System</a>
```

### Option 2: Iframe Embed
Add an iframe to a WordPress page:
```html
<iframe 
  src="https://your-app-url.vercel.app" 
  width="100%" 
  height="800px" 
  frameborder="0"
  style="border: none; border-radius: 8px;">
</iframe>
```

### Option 3: Custom Page Template
Create a custom WordPress page template that redirects to your app or embeds it.

## Data Structure

### Firestore Collections

**courses**
```javascript
{
  name: string,
  accessCode: string,
  createdAt: timestamp
}
```

**students**
```javascript
{
  courseId: string,
  name: string,
  createdAt: timestamp
}
```

**groups**
```javascript
{
  courseId: string,
  name: string,
  studentIds: array,
  createdAt: timestamp
}
```

**reviews**
```javascript
{
  courseId: string,
  groupId: string,
  reviewerId: string,
  reviewerName: string,
  revieweeId: string,
  revieweeName: string,
  scores: {
    team_meetings: number,
    facilitates_contributions: number,
    individual_contributions: number,
    team_climate: number,
    responds_to_conflict: number
  },
  totalScore: number,
  comment: string,
  submittedAt: timestamp
}
```

## Customization

### Modify Rubric
Edit `src/constants/rubric.js` to customize categories, scoring levels, or descriptions.

### Change Styling
Modify CSS variables in `src/index.css` to match your brand:
```css
:root {
  --primary-color: #2563eb;  /* Change to your brand color */
  --primary-dark: #1e40af;
  /* ... other variables */
}
```

## Troubleshooting

### Firebase Connection Issues
- Verify all environment variables are set correctly
- Check Firebase project settings
- Ensure Firestore is enabled

### Students Can't Login
- Verify the student name matches exactly what the professor entered
- Check that the access code is correct
- Ensure the student is registered in the course

### Reviews Not Appearing
- Check Firebase console to verify data is being written
- Verify Firestore security rules allow read access
- Check browser console for errors

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Firebase Console for data/errors
3. Check browser developer console for JavaScript errors

## License

This project is created for educational purposes.

## Credits

Rubric based on the VALUE Rubric for Teamwork from AAC&U (Association of American Colleges & Universities).

