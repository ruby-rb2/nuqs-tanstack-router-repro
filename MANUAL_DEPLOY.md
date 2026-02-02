# 🚀 Manual Deployment Guide - Step by Step

## Create Independent Repository (Outside Company Project)

### Step 1: Copy the sandbox to a separate location

```bash
# Create a new directory OUTSIDE your company project
cd ~
mkdir nuqs-tanstack-router-repro
cd nuqs-tanstack-router-repro

# Copy all files from the sandbox
cp -r /Users/ruby/Devs/NuBuiten/sandbox-reproduction/* .
cp -r /Users/ruby/Devs/NuBuiten/sandbox-reproduction/.* . 2>/dev/null || true

# Remove any git references
rm -rf .git
```

### Step 2: Initialize as new Git repository

```bash
cd ~/nuqs-tanstack-router-repro

# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: nuqs + TanStack Router search params bug reproduction"
```

### Step 3: Create GitHub repository

**Option A: Using GitHub CLI (easiest)**
```bash
# Create a new PUBLIC repository on GitHub
gh repo create nuqs-tanstack-router-repro --public --source=. --remote=origin --push

# This will:
# - Create repo on GitHub
# - Push your code
# - Give you the URL
```

**Option B: Manual via GitHub website**
1. Go to https://github.com/new
2. Repository name: `nuqs-tanstack-router-repro`
3. Make it **Public**
4. **DON'T** initialize with README (we already have one)
5. Click "Create repository"
6. Then run:
```bash
git remote add origin git@github.com:YOUR_USERNAME/nuqs-tanstack-router-repro.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to CodeSandbox or StackBlitz

**CodeSandbox:**
```
https://codesandbox.io/s/github/YOUR_USERNAME/nuqs-tanstack-router-repro
```

**StackBlitz:**
```
https://stackblitz.com/github/YOUR_USERNAME/nuqs-tanstack-router-repro
```

---

## Quick Copy-Paste Commands

```bash
# 1. Copy to independent location
cd ~
mkdir nuqs-tanstack-router-repro
cd nuqs-tanstack-router-repro
cp -r /Users/ruby/Devs/NuBuiten/sandbox-reproduction/* .
cp /Users/ruby/Devs/NuBuiten/sandbox-reproduction/.gitignore .
cp /Users/ruby/Devs/NuBuiten/sandbox-reproduction/.stackblitzrc .
rm -rf .git

# 2. Install dependencies and test
pnpm install
pnpm dev  # Test at http://localhost:5173

# 3. Create git repo
git init
git add .
git commit -m "Initial commit: nuqs search params bug reproduction"

# 4. Push to GitHub (using GitHub CLI)
gh repo create nuqs-tanstack-router-repro --public --source=. --remote=origin --push

# 5. Get your shareable URL
echo "CodeSandbox: https://codesandbox.io/s/github/$(gh repo view --json owner -q .owner.login)/nuqs-tanstack-router-repro"
echo "StackBlitz: https://stackblitz.com/github/$(gh repo view --json owner -q .owner.login)/nuqs-tanstack-router-repro"
```

---

## Alternative: Use StackBlitz WebContainers (No GitHub needed!)

If you don't want to use GitHub at all:

```bash
# 1. Copy to independent location (same as above)
cd ~
mkdir nuqs-tanstack-router-repro
cd nuqs-tanstack-router-repro
cp -r /Users/ruby/Devs/NuBuiten/sandbox-reproduction/* .
cp /Users/ruby/Devs/NuBuiten/sandbox-reproduction/.gitignore .
rm -rf .git

# 2. Install StackBlitz CLI
npm install -g @stackblitz/cli

# 3. Deploy directly (no git needed!)
stackblitz init

# This opens a browser with your shareable link!
```

---

## Zip File Method (Super Simple!)

If you just want to share the code quickly:

```bash
# 1. Create zip
cd ~
mkdir nuqs-tanstack-router-repro
cd nuqs-tanstack-router-repro
cp -r /Users/ruby/Devs/NuBuiten/sandbox-reproduction/* .
cp /Users/ruby/Devs/NuBuiten/sandbox-reproduction/.*ignore . 2>/dev/null || true
rm -rf .git node_modules

# 2. Create zip
cd ..
zip -r nuqs-repro.zip nuqs-tanstack-router-repro

# 3. Upload to:
# - CodeSandbox: https://codesandbox.io/s/ (drag & drop zip)
# - StackBlitz: https://stackblitz.com/ (import from zip)
```

---

## ⚠️ Important Notes

1. **Never use `/Users/ruby/Devs/NuBuiten`** as the repository - that's your company project!
2. Create in `~` (home directory) or `~/projects/` or anywhere else
3. The sandbox should be completely independent
4. Only after it's in a separate location, then push to GitHub

---

## Verification

Before pushing, verify you're NOT in company directory:

```bash
pwd
# Should show: /Users/ruby/nuqs-tanstack-router-repro
# NOT: /Users/ruby/Devs/NuBuiten/...

git remote -v
# Should be empty or show YOUR new repo
# NOT: nubuiten or company repo
```
