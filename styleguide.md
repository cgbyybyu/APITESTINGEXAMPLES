# Karate style guide

This project uses:

- **Feature files (Gherkin):** run `npm run lint` (gherkin-lint). See the [gherkin-lint rules](https://github.com/vsiakka/gherkin-lint).
- **JavaScript** (including `karate-config.js` and `poc/utils/utils.js`): [ESLint](https://eslint.org) with rules aligned to the [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript) where practical for Karate/Nashorn-compatible scripts.

For Java, Maven runs Checkstyle and PMD on `mvn verify`.
