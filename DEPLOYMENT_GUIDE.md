# 🚀 Deployment Guide

## Backend Deployment (Vercel)

### Prerequisites
1. Install Vercel CLI: `npm i -g vercel`
2. Create a Vercel account at vercel.com
3. Login to Vercel: `vercel login`

### Steps to Deploy Backend

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel
   ```
   
3. **Follow the prompts:**
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? **smashy-backend** (or your preferred name)
   - In which directory is your code located? **.**
   - Auto-detected Project Settings? **Y**

4. **Set Environment Variables:**
   After deployment, go to your Vercel dashboard and add these environment variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Your JWT secret key
   - `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name
   - `CLOUDINARY_API_KEY`: Your Cloudinary API key
   - `CLOUDINARY_API_SECRET`: Your Cloudinary API secret

5. **Redeploy after setting environment variables:**
   ```bash
   vercel --prod
   ```

Your backend will be available at: `https://your-project-name.vercel.app`

---

## Frontend Deployment Options

### Option 1: Expo Application Services (EAS) - Recommended
**Best for**: Production apps, app store distribution

1. **Install EAS CLI:**
   ```bash
   npm install -g @expo/cli eas-cli
   ```

2. **Configure EAS:**
   ```bash
   eas build:configure
   ```

3. **Update API URL in your app:**
   Update your ApiService base URL to point to your Vercel backend

4. **Build for production:**
   ```bash
   eas build --platform all
   ```

5. **Submit to app stores:**
   ```bash
   eas submit
   ```

### Option 2: Expo Web + Vercel/Netlify
**Best for**: Web version of your app

1. **Build web version:**
   ```bash
   expo export --platform web
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel
   ```

### Option 3: Create APK for Android
**Best for**: Direct distribution without app store

1. **Build APK:**
   ```bash
   eas build --platform android --profile preview
   ```

---

## Important: Update API URLs

Before deploying, update your frontend API configuration:

**File: `services/ApiService.ts`**
Replace the base URL with your Vercel backend URL:
```typescript
private static BASE_URL = 'https://your-backend-name.vercel.app';
```

---

## Quick Commands Summary

### Backend (Vercel):
```bash
cd backend
vercel
# Set environment variables in Vercel dashboard
vercel --prod
```

### Frontend (EAS):
```bash
npm install -g @expo/cli eas-cli
eas build:configure
eas build --platform android
```

### Frontend (Web):
```bash
expo export --platform web
vercel
```

Your deployed URLs will be:
- **Backend**: `https://your-backend-name.vercel.app`
- **Frontend Web**: `https://your-frontend-name.vercel.app`
- **Mobile App**: Distributed via app stores or direct APK download
