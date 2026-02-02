#!/bin/bash

set -e

echo "🚀 Creating Independent Repository for nuqs Bug Reproduction"
echo ""
echo "This will create a NEW repository OUTSIDE your company project"
echo ""

# Prompt for target directory
read -p "Enter target directory (default: ~/projects/nuqs-tanstack-router-repro): " TARGET_DIR
TARGET_DIR=${TARGET_DIR:-~/projects/nuqs-tanstack-router-repro}

# Expand ~ to home directory
TARGET_DIR="${TARGET_DIR/#\~/$HOME}"

echo ""
echo "📁 Creating directory: $TARGET_DIR"
mkdir -p "$TARGET_DIR"

echo "📋 Copying sandbox files..."
cp -r /Users/ruby/Devs/NuBuiten/sandbox-reproduction/* "$TARGET_DIR/"
cp /Users/ruby/Devs/NuBuiten/sandbox-reproduction/.gitignore "$TARGET_DIR/" 2>/dev/null || true
cp /Users/ruby/Devs/NuBuiten/sandbox-reproduction/.stackblitzrc "$TARGET_DIR/" 2>/dev/null || true
cp /Users/ruby/Devs/NuBuiten/sandbox-reproduction/sandbox.config.json "$TARGET_DIR/" 2>/dev/null || true

# Remove any git references
rm -rf "$TARGET_DIR/.git" 2>/dev/null || true

echo "✅ Files copied successfully!"
echo ""

cd "$TARGET_DIR"

echo "📦 Installing dependencies..."
pnpm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "📍 Your independent repository is at: $TARGET_DIR"
echo ""
echo "🎯 Next steps:"
echo ""
echo "1. Test locally:"
echo "   cd $TARGET_DIR"
echo "   pnpm dev"
echo ""
echo "2. Create git repository:"
echo "   cd $TARGET_DIR"
echo "   git init"
echo "   git add ."
echo "   git commit -m 'Initial commit: nuqs search params bug reproduction'"
echo ""
echo "3. Push to GitHub (using GitHub CLI):"
echo "   gh repo create nuqs-tanstack-router-repro --public --source=. --remote=origin --push"
echo ""
echo "4. Get shareable URLs:"
echo "   CodeSandbox: https://codesandbox.io/s/github/YOUR_USERNAME/nuqs-tanstack-router-repro"
echo "   StackBlitz: https://stackblitz.com/github/YOUR_USERNAME/nuqs-tanstack-router-repro"
echo ""
echo "🎉 Done!"
