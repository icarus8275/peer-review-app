# Deployment Guide

This guide covers deploying your Peer Review application to various hosting platforms.

## Option 1: Vercel (Recommended)

Vercel provides excellent support for React + Vite applications with zero configuration.

### Step-by-Step Deployment

1. **Prepare Your Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Push to GitHub**
   - Create a new repository on GitHub
   - Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/peer-review-app.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration
   
4. **Add Environment Variables**
   - In project settings, go to "Environment Variables"
   - Add all your Firebase variables:
     ```
     VITE_FIREBASE_API_KEY
     VITE_FIREBASE_AUTH_DOMAIN
     VITE_FIREBASE_PROJECT_ID
     VITE_FIREBASE_STORAGE_BUCKET
     VITE_FIREBASE_MESSAGING_SENDER_ID
     VITE_FIREBASE_APP_ID
     ```
   
5. **Deploy**
   - Click "Deploy"
   - Your app will be live at `https://your-project.vercel.app`

### Custom Domain (Optional)
- Go to Project Settings > Domains
- Add your custom domain
- Update DNS settings as instructed

## Option 2: Netlify

1. **Build Your App**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://www.netlify.com)
   - Drag and drop the `dist` folder to deploy
   
   OR use Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod
   ```

3. **Add Environment Variables**
   - Go to Site settings > Build & deploy > Environment
   - Add all VITE_FIREBASE_* variables

4. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

## Option 3: Firebase Hosting

Deploy directly to Firebase Hosting:

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase Hosting**
   ```bash
   firebase init hosting
   ```
   - Select your Firebase project
   - Set public directory to `dist`
   - Configure as single-page app: Yes
   - Set up automatic builds with GitHub: Optional

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

5. **Your app will be live at**:
   ```
   https://your-project.web.app
   ```

## WordPress Integration Methods

### Method 1: Menu Link

1. In WordPress admin, go to Appearance > Menus
2. Add a Custom Link:
   - URL: `https://your-app-url.vercel.app`
   - Link Text: "Peer Review System"
3. Save menu

### Method 2: Iframe Embed

Create a new page in WordPress and add:

```html
<!-- In WordPress Page Editor (HTML mode) -->
<div style="width: 100%; max-width: 1400px; margin: 0 auto;">
  <iframe 
    src="https://your-app-url.vercel.app" 
    width="100%" 
    height="900px" 
    frameborder="0"
    style="border: none; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
  </iframe>
</div>
```

### Method 3: WordPress Plugin

Create a simple WordPress plugin:

1. Create file `wp-content/plugins/peer-review-integration/peer-review-integration.php`:

```php
<?php
/*
Plugin Name: Peer Review Integration
Description: Integrates Peer Review System
Version: 1.0
Author: Your Name
*/

function peer_review_shortcode() {
    $app_url = 'https://your-app-url.vercel.app';
    return '<iframe src="' . $app_url . '" width="100%" height="900px" frameborder="0" style="border: none; border-radius: 8px;"></iframe>';
}
add_shortcode('peer_review', 'peer_review_shortcode');

function peer_review_menu() {
    add_menu_page(
        'Peer Review',
        'Peer Review',
        'read',
        'peer-review',
        'peer_review_page',
        'dashicons-groups',
        30
    );
}
add_action('admin_menu', 'peer_review_menu');

function peer_review_page() {
    echo '<div class="wrap">';
    echo '<h1>Peer Review System</h1>';
    echo peer_review_shortcode();
    echo '</div>';
}
?>
```

2. Activate the plugin in WordPress admin
3. Use shortcode `[peer_review]` on any page

## Environment-Specific Configurations

### Development
```env
# .env.development
VITE_FIREBASE_API_KEY=dev_api_key
```

### Production
```env
# .env.production
VITE_FIREBASE_API_KEY=prod_api_key
```

## Performance Optimization

### Enable Gzip Compression

Add to `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { compression } from 'vite-plugin-compression'

export default defineConfig({
  plugins: [
    react(),
    compression()
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'firebase': ['firebase/app', 'firebase/firestore'],
          'react-vendor': ['react', 'react-dom', 'react-router-dom']
        }
      }
    }
  }
})
```

### Enable Caching

For Vercel, create `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

## Monitoring and Analytics

### Add Google Analytics (Optional)

1. In Firebase Console, enable Google Analytics
2. Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Firebase Performance Monitoring

1. Enable Performance Monitoring in Firebase Console
2. Add to your app:
```bash
npm install firebase
```

```javascript
// In firebase/config.js
import { getPerformance } from 'firebase/performance';

const perf = getPerformance(app);
```

## Continuous Deployment

### Vercel (Automatic)
- Every push to `main` branch automatically deploys
- Pull requests create preview deployments

### Netlify (Automatic)
- Configure in Netlify dashboard
- Link GitHub repository
- Auto-deploy on push

### GitHub Actions (Custom)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Firebase Hosting

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
        env:
          VITE_FIREBASE_API_KEY: ${{ secrets.VITE_FIREBASE_API_KEY }}
          VITE_FIREBASE_AUTH_DOMAIN: ${{ secrets.VITE_FIREBASE_AUTH_DOMAIN }}
          VITE_FIREBASE_PROJECT_ID: ${{ secrets.VITE_FIREBASE_PROJECT_ID }}
          VITE_FIREBASE_STORAGE_BUCKET: ${{ secrets.VITE_FIREBASE_STORAGE_BUCKET }}
          VITE_FIREBASE_MESSAGING_SENDER_ID: ${{ secrets.VITE_FIREBASE_MESSAGING_SENDER_ID }}
          VITE_FIREBASE_APP_ID: ${{ secrets.VITE_FIREBASE_APP_ID }}
      
      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: ${{ secrets.GITHUB_TOKEN }}
          firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
          channelId: live
          projectId: your-project-id
```

## Post-Deployment Checklist

- [ ] Test professor login with access code
- [ ] Test student registration and login
- [ ] Create a test course and add students
- [ ] Create test groups
- [ ] Submit test peer reviews
- [ ] Verify results display correctly
- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Verify data persists after page refresh
- [ ] Test error handling (wrong access code, etc.)

## Updating Your Deployment

### Vercel/Netlify (Git-based)
```bash
git add .
git commit -m "Update message"
git push
```

### Firebase Hosting
```bash
npm run build
firebase deploy
```

## Rollback

### Vercel
- Go to Deployments tab
- Click on a previous deployment
- Click "Promote to Production"

### Netlify
- Go to Deploys tab
- Click on a previous deploy
- Click "Publish deploy"

### Firebase Hosting
```bash
firebase hosting:releases:list
firebase hosting:rollback
```

## Support and Maintenance

- Monitor Firebase Console for usage and errors
- Check hosting platform analytics
- Regularly update dependencies: `npm update`
- Review and update Firestore security rules

## Cost Management

### Firebase Free Tier Limits
- Firestore: 50K reads, 20K writes, 20K deletes per day
- Hosting: 10 GB storage, 360 MB/day transfer

### Monitoring Usage
1. Go to Firebase Console
2. Click "Usage and billing"
3. Monitor your quota usage
4. Set up budget alerts

If you exceed free tier, consider:
- Implementing caching
- Optimizing queries
- Upgrading to Blaze (pay-as-you-go) plan

