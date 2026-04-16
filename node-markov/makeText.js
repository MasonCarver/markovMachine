/** Command-line tool to generate Markov text. */
const fs = require("fs");
const axios = require("axios");
const MarkovMachine = require("./markov");

function generateText(text) {
  let mm = new MarkovMachine(text);
  console.log(mm.makeText());
}

function cat(path) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      console.error(`Error reading ${path}:`, err.message);
      process.exit(1);
    }
    generateText(data);
  });
}

async function webCat(url) {
  try {
    let res = await axios.get(url);
    generateText(res.data);
  } catch (err) {
    console.error(`Error reading ${url}:`, err.message);
    process.exit(1);
  }
}

let method = process.argv[2];
let path = process.argv[3];

if (method === "file") {
  cat(path);
} else if (method === "url") {
  webCat(path);
} else {
  console.error("Usage: node makeText.js file <filename> OR url <URL>");
  process.exit(1);
}
