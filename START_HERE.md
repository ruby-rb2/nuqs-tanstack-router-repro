# 🎯 Quick Start - Deploy Independently

## Option 1: Automated Script (Recommended)

Run this script to create an independent repository:

```bash
cd /Users/ruby/Devs/NuBuiten/sandbox-reproduction
./create-independent-repo.sh
```

This will:
- ✅ Copy all files to a NEW location (outside company project)
- ✅ Install dependencies
- ✅ Give you next steps to push to GitHub

---

## Option 2: Manual Commands

If you prefer doing it manually:

```bash
# 1. Create independent directory
mkdir -p ~/projects/nuqs-tanstack-router-repro
cd ~/projects/nuqs-tanstack-router-repro

# 2. Copy sandbox files
cp -r /Users/ruby/Devs/NuBuiten/sandbox-reproduction/* .
cp /Users/ruby/Devs/NuBuiten/sandbox-reproduction/.gitignore .
rm -rf .git

# 3. Install and test
pnpm install
pnpm dev  # Open http://localhost:5173

# 4. Create git repo
git init
git add .
git commit -m "Initial commit: nuqs search params bug reproduction"

# 5. Push to GitHub
gh repo create nuqs-tanstack-router-repro --public --source=. --remote=origin --push
```

---

## Option 3: No GitHub - Direct to StackBlitz

```bash
# 1. Copy to independent location
mkdir -p ~/projects/nuqs-tanstack-router-repro
cp -r /Users/ruby/Devs/NuBuiten/sandbox-reproduction/* ~/projects/nuqs-tanstack-router-repro/
cd ~/projects/nuqs-tanstack-router-repro

# 2. Deploy with StackBlitz CLI
npx @stackblitz/cli@latest init
```

---

## After GitHub Push

Your shareable URLs will be:

- **CodeSandbox**: `https://codesandbox.io/s/github/YOUR_USERNAME/nuqs-tanstack-router-repro`
- **StackBlitz**: `https://stackblitz.com/github/YOUR_USERNAME/nuqs-tanstack-router-repro`

---

## ⚠️ Important

The sandbox is currently at:
```
/Users/ruby/Devs/NuBuiten/sandbox-reproduction
```

This is INSIDE your company project. **Do NOT push from here!**

Always use the script or manual commands above to create an independent copy first.
