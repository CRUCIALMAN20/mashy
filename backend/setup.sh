#!/bin/bash

echo "🚀 Setting up Smashy Backend..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if MongoDB is running (optional - can use MongoDB Atlas)
if command -v mongod &> /dev/null; then
    echo "✅ MongoDB is available locally"
else
    echo "⚠️  MongoDB not found locally. You can:"
    echo "   1. Install MongoDB locally, or"
    echo "   2. Use MongoDB Atlas (cloud)"
    echo "   3. Update MONGODB_URI in .env file"
fi

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your configuration."
else
    echo "✅ .env file already exists"
fi

# Create uploads directory for file uploads
mkdir -p uploads/photos
echo "✅ Upload directories created"

echo ""
echo "🎉 Setup complete! Next steps:"
echo ""
echo "1. 📝 Edit the .env file with your configuration:"
echo "   - MONGODB_URI (your MongoDB connection string)"
echo "   - JWT_SECRET (a secure random string)"
echo "   - Cloudinary credentials (for image uploads - optional)"
echo ""
echo "2. 🗄️  Start MongoDB (if using locally):"
echo "   mongod"
echo ""
echo "3. 🚀 Start the development server:"
echo "   npm run dev"
echo ""
echo "4. 🌐 Your API will be available at:"
echo "   http://localhost:3000"
echo ""
echo "5. 📖 Read the README.md for API documentation"
echo ""
echo "Happy coding! 💕"
