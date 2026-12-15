# MORANA cups counter

Password-protected page showing cups sold across Shopify and TikTok Shop.
The numbers in `data.enc.json` are AES-256-GCM encrypted (PBKDF2-SHA256, 250k iterations); the page decrypts them in the browser with the password.
Updated hourly by a scheduled Claude task.
