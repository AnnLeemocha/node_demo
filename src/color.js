const chalkCjs = require("chalk-cjs");

console.log(chalkCjs.default.green("成功執行！ (社群)"));

(async () => {
  const chalk = await import("chalk");

    console.log(chalk.default.green("成功執行！"));
    console.log(chalk.default.blue.bold("這是藍色粗體字"));
})();
