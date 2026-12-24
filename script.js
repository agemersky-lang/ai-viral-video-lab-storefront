document.getElementById("year").textContent = new Date().getFullYear();

const checkoutLinks = document.querySelectorAll("[data-checkout]");
const checkoutStatus = document.getElementById("checkout-setup");
const productLink = window.AI_VIDEO_LAB_SHOPIFY_PRODUCT_URL.trim();

if (productLink && URL.canParse(productLink)) {
  const productUrl = new URL(productLink);
  if (
    productUrl.protocol === "https:" &&
    (productUrl.hostname.endsWith(".myshopify.com") ||
      productUrl.hostname === "x56rhx-6j.myshopify.com") &&
    productUrl.pathname.startsWith("/products/")
  ) {
    checkoutLinks.forEach((link) => {
      link.href = productUrl.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
    });
    checkoutStatus.textContent = "Continue to the Shopify product page for secure checkout · one-time payment of $19.99 USD.";
  } else {
    checkoutStatus.textContent = "The Shopify product URL isn't valid. Use your HTTPS Shopify storefront domain and a /products/product-handle path.";
  }
} else if (productLink) {
  checkoutStatus.textContent = "The Shopify product URL isn't valid. Update payment-config.js with your HTTPS storefront product page.";
}
