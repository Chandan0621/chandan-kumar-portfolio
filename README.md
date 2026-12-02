# Chandan Kumar — Personal Portfolio

Ultra-modern, dark-first executive portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**.

## Quick Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure your Web3Forms key for the contact form:
   - Copy `.env.example` to `.env` and replace `YOUR_WEB3FORMS_ACCESS_KEY` with your Web3Forms key, **or** edit `web3formsAccessKey` directly in `src/data/portfolioData.js`.
   - Update your email address and LinkedIn / GitHub / Upwork / Fiverr URLs in `src/data/portfolioData.js`.

3. Run local development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Deployment

- **Vercel:** Import the repository, set `VITE_WEB3FORMS_ACCESS_KEY` in Environment Variables, and deploy with default Vite settings (`npm run build`, output `dist`).
- **GitHub Pages:** Run `npm run build` and publish the `dist/` directory.
