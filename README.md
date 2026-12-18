# Masala & Chai Café — Vadodara demo website

A responsive, beginner-friendly café website made with plain HTML, CSS and JavaScript. It includes a searchable/filterable menu, cart, subtotal, and WhatsApp order-message checkout.

## 1. Before publishing — customise these demo details

1. In `index.html`, replace **Masala & Chai Café** with your real café/business name.
2. Replace the demo address, phone number and opening hours in the Visit Us section.
3. In `script.js`, replace `910000000000` with your WhatsApp number in international format, digits only. For India, start with `91` and do not include `+`, spaces or dashes.
4. Update the sample menu, prices, descriptions and photos in the `products` array in `script.js`.
5. In `index.html`, replace `YOUR-USERNAME` and `YOUR-REPOSITORY` in the canonical URL and JSON-LD `url` with your actual GitHub Pages URL.
6. Replace the demo phone number in the JSON-LD structured data.
7. Use your own food photos or properly licensed images before using this for a real business.

## 2. Publish free with GitHub Pages

1. Sign in at https://github.com and create a new **public** repository, for example `vadodara-cafe`.
2. Upload `index.html`, `style.css`, `script.js`, and this `README.md` to the repository's root (not inside another folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your site will be at `https://YOUR-USERNAME.github.io/vadodara-cafe/`.

## 3. SEO learning checklist

- Write a unique page title and meta description for the actual café and its real location.
- Keep one clear H1 and use descriptive H2 headings.
- Add useful, original descriptions for menu items and image alt text.
- Use compressed WebP food images with descriptive file names (for example `vadodara-masala-chai.webp`).
- Add the real business address, phone, opening hours and accurate `CafeOrCoffeeShop` structured data.
- Create a Google Business Profile and keep its name, address and phone consistent with the website.
- Verify your website in Google Search Console and submit a sitemap when you add one. For this small one-page demo, a sitemap is optional.
- Make pages genuinely useful; do not repeat keywords unnaturally. Example phrase: “Indian café in Vadodara”.
- Check mobile usability, page speed, broken links and spelling before launch.

## 4. Online selling — what this demo does and does not do

The cart works in the browser and creates a WhatsApp order message after you set your real number. It does **not** save orders in a database, calculate delivery, manage stock, or collect payments.

For real online sales, connect a secure backend/order platform and a payment provider such as Razorpay or another provider available to your business. Never put secret API keys in `script.js` or any front-end GitHub file. Use the provider's hosted checkout and server-side verification. Confirm local tax, food licensing, privacy and consumer requirements before taking orders.

## 5. Files

- `index.html` — page content, SEO metadata and local-business structured data
- `style.css` — responsive visual design
- `script.js` — menu search, category filters, cart and WhatsApp message checkout
