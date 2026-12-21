module.exports = {
  default: {
    paths: ['tests/bdd/features/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: [
      'tests/bdd/support/**/*.ts',
      'tests/bdd/step-definitions/**/*.ts',
    ],
    format: [
      'progress',
      'html:reports/cucumber.html',
      'json:reports/cucumber.json',
      'allure-cucumberjs/reporter',
    ],
    formatOptions: {
      resultsDir: 'allure-results',
    },
    parallel: 1,
    retry: 1,
    tags: 'not @template',
    publishQuiet: true,
  },
};
