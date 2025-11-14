# Ahmed Zakari & Co — Local preview

This folder contains a decorated one-page website for Ahmed Zakari & Co.

Files:
- `index.html` — main one-page site
- `assets/css/style.css` — styles
- `assets/js/main.js` — small interactivity (nav toggle + year)

To preview locally:

1. Open `c:\Users\JOSEPH\Downloads\ahmed-zakari-co\site\index.html` in a browser.
2. Or start a simple static server from the `site` folder, e.g. in PowerShell:

```powershell
cd 'c:\Users\JOSEPH\Downloads\ahmed-zakari-co\site'
Start-Process "msedge" -ArgumentList 'index.html'
```

Or use Python (if installed):

```powershell
cd 'c:\Users\JOSEPH\Downloads\ahmed-zakari-co\site'
python -m http.server 8000; Start-Process 'http://localhost:8000'
```

You can edit the files to add real content, replace placeholder images, and wire the contact form to your backend.
