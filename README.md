# @stoplight/storybook-config

<!-- BADGES -->

A shared storybook config for [UI-Kit](https://github.com/stoplightio/ui-kit) based projects.

- Explore the components: [Storybook](https://stoplightio.github.io/storybook-config)
- View the changelog: [Releases](https://github.com/stoplightio/storybook-config/releases)
- Resolved build-related issues and improved package stability.
- Upgraded dependencies for full compatibility with **Node.js 24**.
- Remediated critical security vulnerabilities by updating affected packages.
- Enhanced overall security, reliability, and maintainability of the package.
- Remediated major and normal security vulnerabilities by updating affected packages.


### Features

- **Awesome**: It is.
- .. more features

### Installation

Supported in modern browsers and node.

```bash
# latest stable
yarn add --dev @stoplight/storybook-config
```

### Usage

Please refer to UI-Kit repo for an actual usage.

#### Storybook 6 and webpack 5

This version requires Node.js 18.12 or later, React 16.8 or 17, and Storybook's
webpack 5 builder.
In the consuming project's `.storybook/main.js`, set:

```js
module.exports = {
  core: { builder: 'webpack5' },
  // Keep the project's existing stories, addons and webpack configuration.
};
```

The `webpack-dev-middleware` 7.4.6 resolution in this repository is not inherited
by consumers. Yarn Classic projects must also add the following to their root
`package.json` and reinstall dependencies:

```json
{
  "resolutions": {
    "webpack-dev-middleware": "7.4.6"
  }
}
```

Do not use the webpack 4 builder with that resolution. The deprecated
`@storybook/addon-options` dependency is no longer included; configure Storybook
using its `options` parameter instead. Review the
[Storybook migration guide](https://github.com/storybookjs/storybook/blob/v6.5.16/MIGRATION.md)
when upgrading an existing project.

### Contributing

Run `yarn storybook` to start the local configuration example on port 9001.
The command builds the shared configuration before starting Storybook.

Run `yarn test` for the test suite, `yarn test.prod` for coverage,
`yarn test.update` to update snapshots, or `yarn test.watch` for watch mode.
Run `yarn test.middleware` for the middleware regression test alone.

1. Clone repo.
2. Create / checkout `feature/{name}`, `chore/{name}`, or `fix/{name}` branch.
3. Install deps: `yarn`.
4. Make your changes.
5. Run tests: `yarn test.prod`.
6. Stage relevant files to git.
7. Commit: `yarn commit`. _NOTE: Commits that don't follow the [conventional](https://github.com/marionebl/commitlint/tree/master/%40commitlint/config-conventional) format will be rejected. `yarn commit` creates this format for you, or you can put it together manually and then do a regular `git commit`._
8. Push: `git push`.
9. Open PR targeting the `next` branch.
