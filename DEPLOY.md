# 🚀 Deploy Your Sandbox Online

You have **3 easy options** to put this reproduction online:

---

## ⚡ Option 1: StackBlitz (Fastest - 1 click!)

**No GitHub needed!** Just use the StackBlitz CLI:

### Step 1: Install StackBlitz CLI globally (one-time)
```bash
npm install -g @stackblitz/cli
# or
pnpm add -g @stackblitz/cli
```

### Step 2: Deploy from this directory
```bash
cd /Users/ruby/Devs/NuBuiten/sandbox-reproduction
stackblitz init
```

This will:
1. Upload your code
2. Open the sandbox in your browser
3. Give you a shareable URL like: `https://stackblitz.com/edit/nuqs-repro-xyz123`

---

## 🐙 Option 2: GitHub + CodeSandbox (Most Professional)

### Step 1: Push to GitHub
```bash
cd /Users/ruby/Devs/NuBuiten/sandbox-reproduction
git init
git add .
git commit -m "Initial commit: nuqs search params bug reproduction"

# Using GitHub CLI (recommended)
gh repo create nuqs-tanstack-router-repro --public --source=. --remote=origin --push

# OR manually
# Create repo on GitHub first, then:
# git remote add origin git@github.com:YOUR_USERNAME/nuqs-tanstack-router-repro.git
# git push -u origin main
```

### Step 2: Import to CodeSandbox
Open this URL (replace YOUR_USERNAME):
```
https://codesandbox.io/s/github/YOUR_USERNAME/nuqs-tanstack-router-repro
```

Or:
1. Go to https://codesandbox.io/
2. Click "Create" → "Import from GitHub"
3. Paste your repo URL

---

## 🎯 Option 3: Quick GitHub Gist + StackBlitz

### Step 1: Create Gist
```bash
cd /Users/ruby/Devs/NuBuiten/sandbox-reproduction

# Install gist CLI if needed
# brew install gist

# Upload as gist
gist -p -d "nuqs + TanStack Router Bug Reproduction" $(find . -type f -not -path "*/node_modules/*" -not -path "*/.git/*")
```

### Step 2: Open in StackBlitz
Take the gist URL and open:
```
https://stackblitz.com/github/GIST_URL
```

---

## 🔥 Recommended: Option 1 (StackBlitz CLI)

The **fastest and easiest** method:

```bash
# One-time setup
pnpm add -g @stackblitz/cli

# From the sandbox directory
cd /Users/ruby/Devs/NuBuiten/sandbox-reproduction
stackblitz init
```

---

## 📦 Already Installed Dependencies

The project is ready to go! Dependencies are installed. Just choose your deployment method above.

---

## 🧪 Test Locally First (Optional)

Before deploying, test it works locally:

```bash
cd /Users/ruby/Devs/NuBuiten/sandbox-reproduction
pnpm dev
```

Then open http://localhost:5173

---

## 🎬 After Deployment

Once online, test the bug:

1. Click "Filter Page" link
2. Click "Product Page" link  
3. Click browser BACK button
4. Watch the console logs - with `shallow: true`, you'll see the bug!
5. Change `useShallow = false` in `src/routes/filters.tsx` to see the fix

---

## 💡 Pro Tip

For the **quickest share**, use StackBlitz CLI:
```bash
cd /Users/ruby/Devs/NuBuiten/sandbox-reproduction
npx @stackblitz/cli@latest init
```

No account needed, instant shareable URL! 🎉
