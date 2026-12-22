# Dafne Tapia — CV, Portfolio & Bilingual Blog (EN / FR)

Personal CV, portfolio, and technical blog website for **Dafne Tapia** (Data Scientist & Software Developer, MSc Big Data & Artificial Intelligence in Montpellier, France).

## Features
- **Bilingual (English / French)** toggle (`EN | FR`) persisted in `localStorage` via [translations.js](./assets/js/translations.js)
- **Dark / Light Mode** toggle with system preference detection
- **Responsive CV & Portfolio** ([index.html](./index.html)): Hero, About, Skills & Certifications, Work Experience, Education, Featured Projects, Hobbies, Blog Preview, and Contact
- **Interactive Blog** ([blog.html](./blog.html)) with category filtering and individual article pages

## Structure
```text
personal-blog/
├── index.html                      # Main bilingual CV & portfolio
├── blog.html                       # Filterable blog catalog
├── supplierpulse-pipeline.html     # Article: SupplierPulse (PySpark & Databricks)
├── biomedical-to-ai.html           # Article: Career journey
├── multi-country-workflows.html    # Article: Multi-country banking workflows
├── post-ejemplo.html               # Reusable starter template for new posts
└── assets/
    ├── css/styles.css
    ├── img/
    │   ├── profile.jpg
    │   └── favicon.svg
    └── js/
        ├── translations.js         # EN / FR translation dictionary
        └── main.js                 # Theme, language switch, copy buttons & filters
```

## Local Preview
Open `index.html` directly in your browser, or run a local server:
```powershell
python -m http.server 3000
```
Then open `http://localhost:3000`.
