"use strict";
require("dotenv").config();

const NODE_ENV = process.env.NODE_ENV || "development";
const webpack = require("webpack");

module.exports = {
    mode: NODE_ENV,
    entry: "./src/index.ts",
    output: {
        filename: "bundle.js",
        library: "home",
    },

    watch: NODE_ENV == "development",
    devtool: NODE_ENV == "development" ? "cheap-source-map" : false,
    plugins: [
        new webpack.DefinePlugin({
            NODE_ENV: JSON.stringify(NODE_ENV),
        }),
    ],
    module: {
        rules: [
            {
                test: /\.js$/,
                loader: "babel-loader",
            },
            {
                test: /\.tsx?$/,
                use: "ts-loader",
                exclude: /node_modules/,
            },
        ],
    },
    resolve: {
        extensions: [".tsx", ".ts", ".js"],
    },
};

if (NODE_ENV == "production") {
    module.exports.optimization = {
        minimize: true,
    };
}
