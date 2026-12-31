# Aravalli Land & Estates

Static site: Bootstrap 5.3.9, plain CSS and JavaScript. No build step.
Open index.html (internet needed for Bootstrap and Google Fonts), or upload the folder to any web host.

    index.html       Home page
    listings.html    Map, filters, listings, seller form
    css/style.css    All styling (colours at the top)
    js/main.js       Settings, forms, menu, scroll reveal
    js/listings.js   Sample plots, map, filters, details, save
    js/i18n.js       Hindi text for the home page

## Before going live
1. In js/main.js set CONFIG.whatsapp. Until then WhatsApp buttons go to the enquiry form.
2. Set CONFIG.formEndpoint to receive forms directly. Until then they open the visitor's email app.
3. Check the FAQ answers and the Hindi translation; neither is in the prototype.
4. Replace the sample plots and photo placeholders.
