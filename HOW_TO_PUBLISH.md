# Publish this showcase to GitHub

## 1. Create empty public repo

On GitHub: **New repository** → name e.g. `qa-api-automation-showcase` → **Public** → no README (this folder already has one).

## 2. Push from this folder

```powershell
cd c:\Users\User\Downloads\qa-api-automation-showcase
git init
git add .
git commit -m "feat: sanitized Playwright API automation showcase"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/qa-api-automation-showcase.git
git push -u origin main
```

## 3. Link it

After push, update:

- Portfolio `index.html` / `PORTFOLIO.md` → GitHub URL
- LinkedIn Featured / About → same URL
- CV contact line (optional): add `github.com/<YOUR_USERNAME>/qa-api-automation-showcase`

## Safety checklist before push

- [ ] No `config.json` (only `config.example.json`)
- [ ] No `.env`
- [ ] No real msisdn / PIN / token / internal IP
- [ ] No company proprietary flow docs
- [ ] Samples use `example.com` hosts

This folder is already sanitized for those points.
