# larder-storefront

The customer-facing Larder web shop (React 19 + Vite).

Consumes three packages that live in three other repositories:

| Package | Repo | Language behind it |
|---|---|---|
| `@larder/ui` | [larder-design-system](https://github.com/monorepo-skills/larder-design-system) | TypeScript |
| `@larder/api-client` | [larder-api](https://github.com/monorepo-skills/larder-api) | C# (.NET 8), client generated from OpenAPI |
| (HTTP only) pricing | [larder-pricing](https://github.com/monorepo-skills/larder-pricing) | Rust |

`src/cart/discounts.ts` re-implements the basket discount split that also exists in Rust and C#.
That duplication is one of the polyrepo-tax scenarios this demo shows.

History in this repository is synthetic; see the demo kit for the scenario map.

```bash
pnpm install
pnpm dev
```
