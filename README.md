# EZ Garage website prototype

Interactive marketing website prototype for EZ Garage, an ISN purchasing and supply chain solution.
Built with React and Vite. Copy and data come from the *EZ Garage Website Info Update* (Version 3, 11/30/2026).

## Pages

| Route | Page |
| --- | --- |
| `#home` | Home: why EZ Garage exists, what we provide, who we serve, how we partner, platform introduction |
| `#platform` | Platform: Essential and Enterprise, fit guide, capabilities, connected value, full comparison matrix |
| `#auto-tire-service` | Auto & Tire Service Solutions: challenge explorer and configurator, shop ordering simulation, product categories |
| `#heavy-duty-fleet` | Heavy-Duty & Fleet Solutions: industry challenges, customer segments, interactive service bay, customized kitting |
| `#contact` | Contact Us (prototype form; nothing is sent) and ASCS@isnweb.com |

OE Solutions and Dealership Solutions appear in the Solutions menu as "Coming soon".

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # static build in dist/, works from any folder or static host
```

## Where things live

- `src/data/content.js`: Home and Platform copy, the solutions list for the menu, the contact email.
- `src/data/solutions/auto-tire-service.js`: Auto & Tire Service copy, challenge matrix and product categories.
- `src/components/ChallengeExplorer.jsx`: reusable challenge/solution experience ("Explore one challenge" and "Configure your solution"), driven only by a solution's `challenges` array.
- `src/assets/ez-garage-logo.png`: the original EZ Garage logo, byte-identical to the supplied file.

## Adding an industry solution page

1. Copy `src/data/solutions/auto-tire-service.js` to `src/data/solutions/<new-id>.js` and write its content and challenges.
2. Create `src/pages/<NewSolution>.jsx` (start from `AutoTire.jsx`) and pass the new `challenges` to `<ChallengeExplorer>`.
3. Register the page in `src/routes.js`, and set the solution's `status` to `'live'` in `solutions` in `src/data/content.js`.

## Notes

- All workflow drawings and the ordering simulation are labelled as conceptual. They are not EZ Garage screens and show no real pricing or customer results.
- Enterprise capabilities are described as subject to customer requirements, technical discovery and agreed program scope.
