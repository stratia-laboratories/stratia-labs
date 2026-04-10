# STRAT.IA Whitepapers

This directory contains the whitepapers and research publications for STRAT.IA Technologies.

## Adding New Whitepapers

1. **Create your whitepaper PDF**: Write and export your research paper as a PDF file.

2. **Name the file**: Use a descriptive, URL-friendly name like `artificial-intelligence-strategy-2024.pdf`

3. **Add to repository**: Place the PDF file in this `whitepapers/` directory.

4. **Update the HTML**: Edit `index.html` and add a new `<article class="whitepaper-card">` block inside the `.whitepapers-grid` div.

   Example structure:
   ```html
   <article class="whitepaper-card">
       <h3 class="whitepaper-title">Your Whitepaper Title</h3>
       <p class="whitepaper-description">Brief description of the whitepaper's content and key findings.</p>
       <a href="whitepapers/your-file-name.pdf" class="download-button" download>
           <svg class="download-icon" viewBox="0 0 24 24" width="20" height="20">
               <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
           </svg>
           Descargar PDF
       </a>
   </article>
   ```

5. **Commit and deploy**: Push changes to your GitHub repository to deploy via GitHub Pages.

## Template

Use the `template.md` file as a starting point for structuring your whitepaper content before creating the PDF.

## Security Notes

- Ensure PDFs are scanned for malware before uploading
- Keep file sizes reasonable (< 10MB per file)
- Use descriptive alt text for accessibility if needed

## Current Whitepapers

- `sample1.pdf` - Placeholder for first whitepaper
- `sample2.pdf` - Placeholder for second whitepaper

*Note: The sample PDFs are placeholders. Replace them with your actual research papers.*