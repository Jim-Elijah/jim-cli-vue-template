# jim-cli-vue-template

This template can help you develop Vue 3 and TypeScript projects using Vite. In fact, it's created with Vite, but with some custom tools, including prettier, eslint, husky, lint-staged, to make sure all code are formatted and linted. What's more, commitlint is used to produce [conventional commit format](https://www.conventionalcommits.org/en/v1.0.0/), and changelog can be generated automatically.

Besides, a simple pokemon demo inspired by [pokedex](https://pokedex.hybridshivam.com/pokemon) is provided. All pokemon data are fetched from [pokeapi](https://pokeapi.co).

## Advertisement

You may want to use [jim-cli](https://github.com/Jim-Elijah/jim-cli) to manage templates and create projects.

```sh
# pnpm
pnpm install jim-cli -g

# npm
npm install jim-cli -g

# yarn
yarn global add jim-cli
```

## Pokemon Screenshots

<img src="./list.png" alt="list"/>

<img src="./grid.png" alt="grid" />

<img src="./detail.png" alt="detail" />

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm run dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm run lint
```

### Generate changelog

```sh
pnpm run changelog
```
