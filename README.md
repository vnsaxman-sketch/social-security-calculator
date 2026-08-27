# Social Security Claiming Calculator

A React + TypeScript + Vite web application converted from the original Python/Tkinter Social Security Calculator.

## Purpose

The application compares Social Security claiming at:

- Age 62
- Age 67
- Age 70

The calculator uses the following simplified assumptions:

| Claim Age | Benefit Factor |
|-----------|----------------|
| 62        | 70%            |
| 67        | 100%           |
| 70        | 124%           |

## Features

- Monthly FRA benefit input
- Age 62 calculation
- Age 67 calculation
- Age 70 calculation
- Monthly income
- Yearly income
- Income received before age 67
- Age 62 vs Age 67 break-even
- Age 62 vs Age 70 break-even
- Age 67 vs Age 70 break-even
- Cumulative break-even amount
- Responsive mobile interface
- iPhone-compatible browser interface
- GitHub Pages deployment
- No database required
- No server required

## Technology

- React
- TypeScript
- Vite
- HTML5
- CSS3
- GitHub Actions
- GitHub Pages

## Run Locally

Install dependencies:

    npm install

Start the development server:

    npm run dev

Vite normally starts at:

    http://localhost:5173/

## Build

Create the production application:

    npm run build

The production files will be created in:

    dist/

## Preview Production Build

Run:

    npm run preview

## GitHub Deployment

This project contains:

    .github/workflows/deploy.yml

The workflow automatically builds and deploys the application to GitHub Pages whenever code is pushed to the `main` branch.

### GitHub Setup

Create a GitHub repository.

For example:

    social-security-calculator

Then push the project:

    git init

    git add .

    git commit -m "Initial Social Security Calculator"

    git branch -M main

    git remote add origin https://github.com/YOUR_USERNAME/social-security-calculator.git

    git push -u origin main

After pushing:

1. Open the GitHub repository.
2. Select Settings.
3. Select Pages.
4. Under Build and deployment, select GitHub Actions.
5. Wait for the Actions workflow to finish.
6. GitHub will provide the Pages URL.

## GitHub Pages URL

The resulting URL will normally be:

    https://YOUR_USERNAME.github.io/social-security-calculator/

## Calculation Assumptions

This application intentionally preserves the simplified assumptions of the original Python application.

Full Retirement Age:

    67

Claim at 62:

    70% of FRA benefit

Claim at 67:

    100% of FRA benefit

Claim at 70:

    124% of FRA benefit

## Important Disclaimer

This is a simplified educational calculator.

It does not calculate official Social Security Administration benefits.

It does not currently account for:

- Taxes
- COLAs
- Investment returns
- Earnings test
- Medicare premiums
- Spousal benefits
- Survivor benefits
- Taxation of Social Security benefits
- Changes in Social Security law
- Individual earnings history
- Actual Social Security benefit calculations

For an official estimate, use the Social Security Administration's official tools.

## License

This project is intended for personal and educational use.
