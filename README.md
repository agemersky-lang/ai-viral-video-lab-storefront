# AI Viral Video Lab — public storefront

This repository contains only the public sales landing page. The paid course pack remains in a separate private repository and must be delivered to customers through Shopify Digital Downloads or another protected delivery service.

## Finish publishing GitHub Pages

The public repository is ready, but GitHub's Pages API denied automated activation. Sign in to GitHub and open [Settings → Pages](https://github.com/agemersky-lang/ai-viral-video-lab-storefront/settings/pages). Under **Build and deployment**, choose **GitHub Actions** as the source. Then open the **Actions** tab, choose **Publish storefront**, and run the workflow on `main`. The public site URL is `https://agemersky-lang.github.io/ai-viral-video-lab-storefront/`; it works after the workflow completes successfully.

## Shopify product setup

1. In Shopify Admin, open **Products → Add product**. Create **AI Viral Video Lab — Short-Form Video Course** with a **one-time price of $19.99 USD** and set its product handle to **`ai-viral-video-lab`** (Edit website SEO → URL and handle). The storefront button links to `https://x56rhx-6j.myshopify.com/products/ai-viral-video-lab`.
2. Install Shopify's **Digital Downloads** app from the Shopify App Store. Download `AI-Viral-Video-Lab-Course-Pack.zip` from the private `ai-viral-video-lab` GitHub repository, then attach it to the product in Digital Downloads and configure the product as a digital download (no shipping). The app sends customers its download instructions/link after a completed purchase. Confirm the downloaded ZIP contains the course, workbook, and prompt library.
3. Configure payment providers in **Settings → Payments**. Activate the methods available to your store and region, complete any verification Shopify requests, and test a checkout. Add your own support email, refund/access terms, and tax settings before launch.
4. To change the product URL, update `AI_VIDEO_LAB_SHOPIFY_PRODUCT_URL` in `payment-config.js` and republish. Keep the product published to the Online Store sales channel.

Shopify, not this static site, handles the product page and payment checkout. Payment options depend on your store's country, configuration, and customer eligibility. Never put Shopify admin credentials, private API secrets, or customer data in this repository.

## Show USD and use your own domain

The screenshot shows the Shopify product price field using **EUR**. The sales-page snippet already labels the offer **$19.99 USD**, but only Shopify can change the actual checkout currency.

### Change the store currency to USD

1. In Shopify Admin, open **Settings → General** and look in **Store defaults** for **Store currency** (the exact labels can vary by admin version).
2. Change the store currency to **USD**, save, then return to the product and confirm the price is **19.99 USD**. Check every other product, discounts, taxes, shipping settings, reports, and payout setup before selling: this is a store-wide currency change, and changing the currency symbol in theme code alone does not change what checkout charges.
3. If Shopify locks the currency control or warns that a currency change is unavailable, stop and contact Shopify Support rather than trying to work around it. Confirm your Shopify Payments/payout currency and any existing order implications with Shopify before proceeding.

### Replace `myshopify.com` in customer-facing URLs

You chose **`aivideolab.com`** as the domain to try. I have not registered it; availability and price must be checked in your Shopify account.

1. In Shopify Admin, open **Settings → Domains → Buy new domain**, search for `aivideolab.com`, and review the price and renewal terms. Purchase it there only if it is available and you accept the cost. If unavailable, choose another domain.
2. In **Settings → Domains**, set the connected domain as the **primary domain** and wait for Shopify to finish connecting it and issuing HTTPS.
3. Test the product page and checkout on the new domain. The Custom Liquid buttons use Shopify's `routes.root_url`, so they follow the connected Shopify domain automatically.
4. The separate GitHub Pages landing page currently uses the old `myshopify.com` URL in `payment-config.js`. Once the custom domain is connected and tested, update that setting to `https://aivideolab.com/products/ai-viral-video-lab` and publish the change. Do not switch the link before the domain works, or the buy buttons may point to a broken URL.

Registering a domain has a cost and requires your Shopify account. I cannot purchase or connect one from this session.

## Add the designed page to your Shopify theme

The file [`shopify/ai-viral-video-lab-homepage-v3.liquid`](shopify/ai-viral-video-lab-homepage-v3.liquid) is the recommended replacement. Its first-screen **Buy the course** button scrolls down to a live Shopify product card on the same page; that card displays the Shopify product's current price and provides an **Add course to cart** button. The product card uses Shopify product handle `ai-viral-video-lab`. Version 2 remains available as [`shopify/ai-viral-video-lab-homepage-v2.liquid`](shopify/ai-viral-video-lab-homepage-v2.liquid), and the original section is in [`shopify/ai-viral-video-lab-custom-liquid.liquid`](shopify/ai-viral-video-lab-custom-liquid.liquid).

1. In Shopify Admin, open **Online Store → Themes → Customize** for the published theme.
2. Select the home page. Choose **Add section → Custom liquid** (or add a Custom liquid block where your theme allows it).
3. Open `shopify/ai-viral-video-lab-homepage-v3.liquid`, copy its full contents, paste them into the Custom liquid editor, and save. Replace the prior Custom Liquid content rather than adding another copy.
4. Confirm the product is published to Online Store and its handle is `ai-viral-video-lab`. Preview on desktop and phone. The top CTA should scroll to the product card near the bottom; its add-to-cart button submits the available Shopify variant.

This only changes the sales page. It does not change Shopify inventory or delivery settings.

## Fix “Sold out” for a digital course

In Shopify Admin, open **Products → AI Viral Video Lab — Short-Form Video Course**:

1. Set **Status** to **Active** and confirm **Online Store** is selected under sales channels and apps.
2. In the product's shipping section, mark it as a digital product / turn off **This is a physical product** so checkout does not request shipping.
3. Under **Inventory** for every variant, turn off **Track quantity** for this unlimited digital download. If you intentionally track a limited number of seats, keep tracking and enable **Continue selling when out of stock** only if you really intend to take orders after inventory reaches zero.
4. In the Digital Downloads app, attach the course ZIP and test the order-delivery email. Place a test order before making the product available to customers.

Don't just hide the “Sold out” label with theme code: Shopify may still block checkout if the variant is unavailable.

## Publish this storefront

The GitHub Pages site URL is `https://agemersky-lang.github.io/ai-viral-video-lab-storefront/`. Once Pages finishes its first deployment, point the Shopify Online Store navigation or a custom domain to this storefront if desired. Course downloads are intentionally not stored in this public repository.
