<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/header-dark.svg">
  <img src=".github/assets/header-light.svg" width="100%" alt="cuzeacflorin.fr">
</picture>

every little pixel counts

<br>

my portfolio, with the articles i write,<br>
the components i share and small tools for the web.

[visit](https://cuzeacflorin.fr/en) &nbsp;·&nbsp; [features](#features) &nbsp;·&nbsp; [components](#components) &nbsp;·&nbsp; [development](#development)

<br>

<a href="https://cuzeacflorin.fr/en">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/home-dark.webp">
  <img src=".github/assets/home-light.webp" width="840" alt="the home page of the site, with a handwritten bonjour above a portrait and the name florin cuzeac">
</picture>
</a>

<sub>next.js &nbsp;·&nbsp; react &nbsp;·&nbsp; typescript &nbsp;·&nbsp; tailwind css &nbsp;·&nbsp; base ui</sub>

&nbsp;

</div>

## features

- **about me** &nbsp; my [projects](https://cuzeacflorin.fr/en/projects), my [experience](https://cuzeacflorin.fr/en/experience) and my [cv](https://cuzeacflorin.fr/en/cv), to print or to download. the home page can also send it by email, and shows my github activity.
- **articles** &nbsp; [what i learned](https://cuzeacflorin.fr/en/articles) along the way, sorted by topic and by series.
- **components** &nbsp; [react components](https://cuzeacflorin.fr/en/components) to try on the page, then to install with the shadcn cli.
- **tools** &nbsp; [fourteen small tools](https://cuzeacflorin.fr/en/utils) for the web: regex, json, jwt, cron, contrast, colors, hashes and more.
- **two languages** &nbsp; french at the root, english under `/en`, down to the main feeds and the social cards.
- **search** &nbsp; `⌘K` opens it from anywhere. it looks in the titles, the topics and the first lines of the articles, components and tools, and forgives accents and typos.
- **plain text** &nbsp; every article, component and tool has a markdown version, listed in [llms.txt](https://cuzeacflorin.fr/llms.txt). rss and json feeds are there too.
- **offline** &nbsp; the site can be installed, and it keeps pages you opened to show them again without a network.
- **light** &nbsp; the [weight of the pages](https://cuzeacflorin.fr/en/weight) is measured in a real browser and published. the tests fail when one of the main pages goes over its limit.
- **accessible** &nbsp; the tests check the main pages with axe, and fail when it finds a violation.

## components

three components can be added to any project that uses shadcn/ui:

| component                                                                                      | what it does                                             |
| ---------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| [`theme-switcher`](https://cuzeacflorin.fr/en/components/theme-switcher-component)             | picks the system, light or dark theme, with next-themes. |
| [`apple-hello-effect`](https://cuzeacflorin.fr/en/components/writing-effect-inspired-by-apple) | writes "bonjour" by hand, like the hello of apple.       |
| [`flip-sentences`](https://cuzeacflorin.fr/en/components/flip-sentences-component)             | goes through a list of sentences, one after the other.   |

declare the registry once, then add the one you want:

```sh
npx shadcn@latest registry add "@envindavsorg=https://cuzeacflorin.fr/r/{name}.json"
npx shadcn@latest add @envindavsorg/theme-switcher
```

## development

you need node 24 and pnpm 10.

```sh
git clone https://github.com/envindavsorg/portfolio.git
cd portfolio
pnpm install
echo "GITHUB_API_TOKEN=your-token" > .env.local
pnpm dev
```

the site opens on `http://localhost:1408`. the token is the only variable it needs to start: with a wrong one it still runs, without its github numbers.

| command               | what it does                                                                             |
| --------------------- | ---------------------------------------------------------------------------------------- |
| `pnpm build`          | builds the site for production.                                                          |
| `pnpm preview`        | builds it, then serves it on port 1408.                                                  |
| `pnpm types`          | checks the types.                                                                        |
| `pnpm check`          | checks the code with biome. `pnpm fix` also repairs it.                                  |
| `pnpm test`           | runs the unit tests.                                                                     |
| `pnpm test:e2e`       | tests the site in a real browser. it needs `pnpm exec playwright install chromium` once. |
| `pnpm registry:build` | rebuilds the components that others can install.                                         |

the other variables are optional, and go in `.env.local` too:

| variable                                                                                            | what it turns on                                                                |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `GITHUB_USERNAME`, `GITHUB_REPO_NAME`                                                               | the github activity of this account, and the last commit of this repository.    |
| `RESEND_API_KEY`                                                                                    | sending the cv by email.                                                        |
| `DATABASE_URL`, `BETTER_AUTH_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `ADMIN_GITHUB_ID` | the private space where i edit the content. nobody gets in when one is missing. |

the private space also needs a postgres database, prepared once with `migrations/0001_better_auth.sql`, and the first two variables to save.

the texts are in `src/content`, in french, with their english version in the `en` folder next to them. the labels of the interface are in `messages`.

## license

the code is under the [mit license](LICENSE).

<br>

<div align="center">

<sub>-- imagine, code, create, inspire --</sub>

&nbsp;

</div>
