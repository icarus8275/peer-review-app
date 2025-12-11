# Getting Started - Peer Review Application

## 🚀 What You Have

A fully functional peer review web application with:
- ✅ Professor dashboard for managing courses, students, and groups
- ✅ Student interface for submitting peer reviews
- ✅ Real-time Firebase database
- ✅ Responsive design for all devices
- ✅ Professional UI with smooth animations
- ✅ Complete documentation

## 📋 Before You Start

You need:
1. **Node.js** installed on your computer
2. **Firebase account** (free - create at firebase.google.com)
3. **10-15 minutes** for initial setup

## 🏃 Quick Setup (3 Easy Steps)

### Step 1: Install Dependencies

Open PowerShell/Command Prompt in the project folder:

```powershell
npm install
```

### Step 2: Set Up Firebase

1. **Create Firebase Project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project"
   - Name: "peer-review-app" (or any name)
   - Click "Create project"

2. **Enable Firestore**:
   - Click "Firestore Database"
   - Click "Create database"
   - Choose "Production mode"
   - Select your location
   - Click "Enable"

3. **Set Security Rules**:
   - Go to "Rules" tab
   - Copy content from `firestore.rules` file
   - Paste and click "Publish"

4. **Get Your Config**:
   - Click ⚙️ > "Project settings"
   - Scroll to "Your apps"
   - Click Web icon `</>`
   - Copy the config values

5. **Create .env file**:
   - Copy `.env.template` to `.env`
   - Fill in your Firebase values

### Step 3: Run the Application

```powershell
npm run dev
```

Open browser to: **http://localhost:3000**

## 🎓 First Time Usage

### Create Your First Course (As Professor)

1. Select **"Professor"** role
2. Enter access code: **"DEMO2024"** (or any code)
3. Click Login
4. Go to **Student Management** tab
5. Add some students:
   ```
   John Smith
   Jane Doe
   Mike Johnson
   Sarah Williams
   ```
6. Go to **Group Management** tab
7. Create a group:
   - Name: "Team Alpha"
   - Select 3-4 students
   - Click "Create Group"

### Test Student Review (As Student)

1. Open **new incognito/private window**
2. Select **"Student"** role
3. Name: **"John Smith"** (must match exactly)
4. Access code: **"DEMO2024"** (same as professor)
5. Click Login
6. Select your group
7. Choose a teammate to review
8. Select scores for all 5 categories
9. Add optional comment
10. Click "Submit Review"

### View Results (As Professor)

1. Back in professor window
2. Go to **Review Results** tab
3. See average scores
4. View detailed reviews

## 🌐 Deploy to Production

### Option A: Vercel (Recommended - Easiest)

1. **Push to GitHub**:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/peer-review.git
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repo
   - Add environment variables (all VITE_FIREBASE_* vars)
   - Click "Deploy"
   - Done! You'll get a URL like: `https://peer-review-abc123.vercel.app`

### Option B: Netlify

1. Build your app:
   ```powershell
   npm run build
   ```

2. Drag & drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

3. Add environment variables in Netlify settings

## 🔗 WordPress Integration

### Simple Method (Recommended)

1. **Create WordPress Page**
2. **Add HTML Block**
3. **Paste**:
   ```html
   <iframe 
     src="https://your-vercel-url.vercel.app" 
     width="100%" 
     height="900px" 
     style="border:none; border-radius:12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
   </iframe>
   ```
4. **Publish** page

See `WORDPRESS_INTEGRATION.md` for advanced options (plugins, shortcodes, QR codes).

## 📊 What Students Will See

1. Login screen with name entry
2. List of available groups
3. Their group highlighted
4. Clean review form with:
   - Dropdown to select teammate
   - 5 categories with detailed descriptions
   - 4 scoring levels per category
   - Live score calculation
   - Optional comment box
5. Success confirmation

## 📈 What Professors Will See

1. **Student Management**:
   - Complete student list
   - Add/delete students
   - Bulk import option

2. **Group Management**:
   - All groups displayed
   - Member assignments
   - Edit/delete options

3. **Review Results**:
   - Average score table
   - Visual progress bars
   - Detailed review cards
   - Individual comments
   - Submission dates

## 🎯 Tips for Success

### For Professors

- **Create access code early** and share with students
- **Add students before class** to save time
- **Create groups strategically** (3-5 members ideal)
- **Monitor results regularly** throughout semester
- **Download data periodically** as backup

### For Students

- **Save your access code** - you'll need it each time
- **Spell your name exactly** as registered
- **Review thoughtfully** - scores help teammates improve
- **Add comments** - specific feedback is most valuable
- **Submit on time** - professors can see submission dates

## ⚙️ Customization

### Change Rubric

Edit `src/constants/rubric.js`:
- Modify category names
- Change point values
- Update descriptions
- Add/remove categories

### Change Colors

Edit `src/index.css`:
```css
:root {
  --primary-color: #2563eb;  /* Your brand color */
  --primary-dark: #1e40af;
  /* etc. */
}
```

### Change Text

All text is in English and can be easily modified in component files.

## 🆘 Troubleshooting

### "Invalid access code"
→ Make sure professor created course first with that code

### "Student information not found"  
→ Name must exactly match (case-sensitive)

### Firebase errors
→ Check `.env` file has correct values
→ Verify Firestore is enabled in Firebase Console

### Nothing happens when clicking buttons
→ Check browser console (F12) for errors
→ Verify Firebase security rules are published

### Styles not loading
→ Clear browser cache (Ctrl+Shift+Delete)
→ Hard refresh (Ctrl+F5)

## 📚 Documentation Index

1. **README.md** - Complete documentation
2. **QUICK_START.md** - 10-minute setup
3. **FIREBASE_SETUP.md** - Detailed Firebase guide
4. **DEPLOYMENT.md** - Hosting options
5. **WORDPRESS_INTEGRATION.md** - WordPress integration
6. **PROJECT_SUMMARY.md** - Project overview

## ✅ Pre-Launch Checklist

Before sharing with students:

- [ ] Firebase configured correctly
- [ ] .env file has all values
- [ ] App runs locally (`npm run dev`)
- [ ] Test course created
- [ ] Test students added
- [ ] Test group created
- [ ] Test review submitted
- [ ] Results display correctly
- [ ] Deployed to production
- [ ] WordPress integrated (if applicable)
- [ ] Access code shared with students
- [ ] Instructions provided to students

## 🎊 You're Ready!

Everything is set up and ready to use. Your students can now submit peer reviews, and you can track their team work performance!

**Need help?** Check the other documentation files or review the troubleshooting section above.

Happy teaching! 📚

