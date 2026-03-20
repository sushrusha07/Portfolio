# Sushrusha Palla — Portfolio

Personal portfolio website built with React. Deployable on Vercel in minutes.

## 🚀 Deploy to Vercel (3 steps)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/sushrusha07/portfolio.git
git push -u origin main
```

### 2. Import on Vercel
1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repo `sushrusha07/portfolio`
3. Framework preset: **Create React App** (auto-detected)
4. Click **Deploy** — done! 🎉

### 3. Custom domain (optional)
In Vercel dashboard → your project → **Settings → Domains** → add your domain.

---

## 🛠 Run locally
```bash
npm install
npm start
```
Open [http://localhost:3000](http://localhost:3000)

## 📦 Build for production
```bash
npm run build
```

## 🎨 Customization

### Update your info
All your data lives in `src/App.js` at the top:
- `PROJECTS` array — titles, descriptions, GitHub links, tags
- `SKILLS` object — skill categories and items
- `CERTS` array — certifications
- Hero section — name, bio, typewriter roles

### Change colors
Edit CSS variables in `src/index.css` under `:root { ... }`

---

Built with React · Deployed on Vercel
