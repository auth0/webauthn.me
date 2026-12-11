const { merge } = require("webpack-merge");

const common = require("./webpack.common.js");

module.exports = merge(common, {
    mode: "development",
    entry: {
        index: "./src/index.js",
        tutorial: "./src/tutorial/index.js",
        debugger: "./src/debugger/index.js",
        browserSupport: "./src/browser-support/index.js",
        "cookie-consent": './src/cookie-consent.js',
        info: "./src/info/index.js",
        "theme-init": './src/site/theme-init.js',
        site: './src/site/index.js'
    },
    output: {
        filename: "[name].js",
        path: __dirname + "/dist/js",
    },
});
