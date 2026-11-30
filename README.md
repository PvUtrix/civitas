# Civitas — Freedom of Citizenship

**Choose your country. Keep your home.**

An open thought experiment about choosing one's state independently of birthplace and residence. Governments compete for citizens' trust, not territorial control. Citizenship is a voluntary social contract, and exit complements democratic participation.

- [Manifesto](docs/manifesto.md)
- [Government as Code](docs/government-as-code.md)
- [Example policy histories](docs/policy-history/)
- [Universal rights](docs/universal-human-rights.md)
- [Territorial governance](docs/territorial-governance.md)
- [Product specification](docs/product-specification.md)
- [Roadmap to a decentralized global federation](ROADMAP.md)
- [Research comparison with related governance projects](research/related-governance-projects.md)
- [Stories](stories/)
- [Film prompts](film/video-prompts.md)

This is a speculative concept, not a real citizenship, tax or legal service. The interactive registry is a standalone React, TypeScript, Vite and Tailwind prototype set in 2047.

## Run locally

Use Node.js 22.12 or later. Run `npm ci` and `npm run dev`, then open the local URL printed by Vite. The app uses the `/civitas/` base path for GitHub Pages.

## Try the simulation

[Open the Civitas registry on GitHub Pages](https://pvutrix.github.io/civitas/)

Open the marketplace, compare Aurora, Nordia and Liberta, and review a social contract. Choose a residence plan and a reason for leaving, then accept the demo agreement. Membership history persists in this browser’s local storage. No accounts or personal details are required.

The original stories describe 23 offers. The prototype implements the three specified alternatives. Values matches, rates, allocations, governance figures and stewardship proposals are illustrative. Solaria’s rate and service scores are sample inputs. The manifesto and governance documents distinguish agreed principles from proposed mechanisms and open questions.

Citizen profile lets you weight 16 values and preview the resulting society rankings. The tax simulator breaks annual contributions into 12 services. In the territory marketplace you can submit a fictional plan, simulate each ward’s ballot, and finalize a stewardship round. Two of the three wards must support an operator to award the demo mandate. The governance dashboard reports quarterly membership flows, departures, finances and service outcomes for each society. Its illustrative aggregates are independent of your browser’s individual demo actions.

## Test and deploy

Run `npm run build`, `npx playwright install chromium`, then `npm test`. The browser suite runs against the built site and covers navigation, selection, taxes, confirmation, history, residence and mobile navigation. To use an existing Google Chrome installation, run `PLAYWRIGHT_CHANNEL=chrome npm test`.

GitHub Pages serves the root of the `gh-pages` branch. After building and testing a release from `main`, publish the contents of `dist/` and an empty `.nojekyll` file to that branch.

## Assets and licensing

The society landscapes are illustrative photographs from Unsplash ([Aurora](https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1), [Nordia](https://images.unsplash.com/photo-1469474968028-56623f02e42e), [Liberta](https://images.unsplash.com/photo-1516483638261-f4dbaf036963)). Third-party images and packages retain their respective licenses. See [the project licensing note](LICENSE-NOTE.md) for the code and original writing.
