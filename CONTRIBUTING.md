# Contributing to Devam (LifeDrishti AI)

Thanks for your interest in contributing! Devam is an open-source, multi-modal
AI wellness twin built with Next.js, TypeScript, and the NVIDIA NIM API.

> ⚠️ LifeDrishti AI is an educational wellness assistant, **not** a medical
> diagnostic system. Please keep contributions consistent with that: no
> disease-diagnosis or medication claims.

## Getting started

```bash
# 1. Fork this repository and clone your fork
git clone https://github.com/<your-username>/Devam.git
cd Devam

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Fill in your own keys in .env.local (never commit this file)

# 4. Run the development server
npm run dev
# Open http://localhost:3000
```

You can also explore the app in **Demo Mode** from the landing page, which
uses sample data and needs no API keys.

## Making a change

1. Create a branch from `main`: `git checkout -b feat/short-description`
   (or `fix/...`, `docs/...`).
2. Make your change, keeping the existing code style (TypeScript, Tailwind
   CSS, ShadCN UI components).
3. Verify it builds and lints:

   ```bash
   npm run lint
   npm run build
   ```

4. Commit with a clear message, e.g. `feat: add stress heatmap legend`.
5. Push your branch and open a pull request against `main`, describing what
   changed and how you tested it.

## Reporting issues

Open a GitHub issue with steps to reproduce, expected vs. actual behaviour,
and your browser/OS if it's a UI bug. Feature ideas are welcome too — explain
the problem you're solving, not just the solution.

## License

By contributing, you agree that your contributions will be licensed under the
[MIT License](LICENSE).
