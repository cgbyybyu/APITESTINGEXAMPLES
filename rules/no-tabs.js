"use strict";

/**
 * Custom gherkin-lint rule (upstream 4.x has no built-in no-tabs).
 */
const rule = "no-tabs";

function run(unused, file) {
  const errors = [];
  let lineNo = 1;
  file.lines.forEach((line) => {
    if (/\t/.test(line)) {
      errors.push({
        message: "Tabs are not allowed",
        rule: rule,
        line: lineNo
      });
    }
    lineNo++;
  });
  return errors;
}

module.exports = {
  name: rule,
  run: run
};
