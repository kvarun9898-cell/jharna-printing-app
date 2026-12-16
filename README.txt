JHARNA XEROX & PRINTING – FIRST PWA VERSION

WHAT IS INCLUDED
- Mobile-friendly home page
- Service list
- Order form that opens WhatsApp with the order details
- Optional document picker; customer must attach the file manually in WhatsApp
- PWA manifest and service worker for install/offline caching
- Prices are not displayed; customers are asked to request rates

IMPORTANT SETTINGS
1. Open app.js and confirm SHOP_WHATSAPP is 919885979805.
2. Open index.html and confirm shop name, location and phone number.
3. Change "Chudi Bazar" if you want a more complete shop address.

HOW TO TEST ON YOUR COMPUTER
- Extract the ZIP.
- Open a terminal in this folder.
- Run: python -m http.server 8000
- Open: http://localhost:8000
- Test the form on a phone or computer. WhatsApp Web/app should open.

HOW TO PUBLISH FREE
- Create a GitHub repository and upload all files in this folder.
- In GitHub: Settings > Pages > Deploy from a branch > main > /(root) > Save.
- Wait for the published HTTPS URL.
- Open that URL on Android Chrome, use the browser menu and choose "Install app" or "Add to Home screen".

NOTES
- PWA installation/service workers require HTTPS (or localhost for testing).
- This first version does not store orders, accept payments, or upload documents to a server.
- WhatsApp message prefill cannot attach the file automatically. Customer must attach it in the chat.
- Test the WhatsApp number and all content before sharing the link.
