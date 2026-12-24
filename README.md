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

## Publish this storefront

The GitHub Pages site URL is `https://agemersky-lang.github.io/ai-viral-video-lab-storefront/`. Once Pages finishes its first deployment, point the Shopify Online Store navigation or a custom domain to this storefront if desired. Course downloads are intentionally not stored in this public repository.
