## Portfolio (migrated from v0 static site)
- The home page renders the original static HTML from src/content/portfolio-body.html with src/portfolio.css and the original DOM script in src/lib/portfolio.ts (initPortfolio on mount). Why: verbatim port keeps the original look and behavior; edit content in that HTML file.
- Contact form submissions use a validated server function and Hostinger SMTP email; they are not saved to a database. Why: messages reach the owner without depending on a visitor's email app.
