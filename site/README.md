# Ahmed Zakari & Co — Multi-Page Website

This folder contains a fully-functional multi-page website for Ahmed Zakari & Co with separate pages for each section.

## Files & Pages

**Home Page**
- `index.html` — Main landing page with overview cards linking to all sections

**Service Pages** (each with header, content, and footer)
- `about.html` — About Us, Mission & Vision, Background, Management Team
- `services.html` — Our Services, Specialist Areas
- `portfolio.html` — Portfolio with detailed engagement descriptions
- `news.html` — News & Events
- `careers.html` — Careers, Vacancies, Employees' Stories
- `resources.html` — Resource Center, Publications, Brochures, Forms
- `contact.html` — Contact information and contact form

**Assets**
- `assets/css/style.css` — Responsive stylesheet for all pages
- `assets/js/main.js` — Navigation toggle and dynamic footer year

## Navigation

Every page includes a consistent header with navigation links to all other pages, making it easy to browse through the entire site.

## To Preview Locally

### Option 1: Direct File Open
Simply open `index.html` in your browser:
```
Double-click: site\index.html
```

### Option 2: Python HTTP Server
From PowerShell, run:
```powershell
cd 'c:\Users\JOSEPH\Downloads\ahmed-zakari-co\site'
python -m http.server 8000
```
Then open http://localhost:8000 in your browser.

### Option 3: Edge/Browser Open
```powershell
cd 'c:\Users\JOSEPH\Downloads\ahmed-zakari-co\site'
Start-Process "msedge" -ArgumentList 'index.html'
```

## Customization

All pages use the same CSS file (`assets/css/style.css`), so styling changes apply globally. Update content in any HTML file as needed for real data, images, and contact information.

## Features

✓ Fully responsive design (mobile, tablet, desktop)  
✓ Consistent header/footer navigation across all pages  
✓ Mobile hamburger menu toggle  
✓ Contact form with validation  
✓ Professional styling and layout  
✓ Easy to extend with additional pages

