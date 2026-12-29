<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/header-dark.svg">
  <img src=".github/assets/header-light.svg" width="100%" alt="cuzeacflorin.fr">
</picture>

every little pixel counts

<br>

my portfolio, on a single page:<br>
who i am, where i worked and what i build.

[visit](https://cuzeacflorin.fr/en) &nbsp;·&nbsp; [features](#features) &nbsp;·&nbsp; [development](#development) &nbsp;·&nbsp; [deployment](#deployment)

<br>

<a href="https://cuzeacflorin.fr/en">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/home-dark.webp">
  <img src=".github/assets/home-light.webp" width="840" alt="the top of the page, with a handwritten hello above a portrait and the name florin cuzeac">
</picture>
</a>

<sub>next.js &nbsp;·&nbsp; react &nbsp;·&nbsp; typescript &nbsp;·&nbsp; tailwind css &nbsp;·&nbsp; cloudflare</sub>

&nbsp;

</div>

## features

- **no javascript** &nbsp; the page is plain html and css. the handwriting, the pixels of the name, the moving logos and the details that unfold all work without a script.
- **light** &nbsp; the whole page weighs about 70 kb, fonts and portrait included. the tests fail above 80.
- **two languages** &nbsp; french at the root, english under `/en`.
- **two themes** &nbsp; light or dark, like your system.
- **accessible** &nbsp; the tests check both languages and both themes with axe, and fail when it finds a violation.
- **calm** &nbsp; nothing moves if your system asks for less motion.

## development

you need node 24 and pnpm 10.

```sh
git clone https://github.com/envindavsorg/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

the site opens on `http://localhost:1408`. it needs no variable and no account.

| command        | what it does                                                                                                |
| -------------- | ----------------------------------------------------------------------------------------------------------- |
| `pnpm build`   | writes the site in `out`, ready to be served.                                                               |
| `pnpm preview` | serves `out` on port 1408, with the local server of cloudflare. build first.                                |
| `pnpm types`   | checks the types.                                                                                           |
| `pnpm check`   | checks the code with biome. `pnpm fix` also repairs it.                                                     |
| `pnpm test`    | tests what was built in a real browser. it needs `pnpm exec playwright install --only-shell chromium` once. |

all the texts are in `src/content.ts`, in both languages. the resume is `public/cv.pdf`.

## deployment

the site is a folder of files, served by cloudflare workers. every push to `main` puts it online once the tests pass. to do it by hand:

```sh
pnpm build
pnpm exec wrangler deploy
```

the headers are in `public/_headers`. the addresses of the previous version of the site, with its articles and its tools, lead back to the home page through `public/_redirects`.

## license

the code is under the [mit license](LICENSE).

<br>

<div align="center">

<sub>-- imagine, code, create, inspire --</sub>

&nbsp;

</div>
