const fs = require("fs");
const path = require("path");

const folder = "./";

function replaceInFile(filePath) {
  let data = fs.readFileSync(filePath, "utf8");
  let result = data.replace(/RAJPOOT HACKER/g, "RAJPOOT HACKER");
  fs.writeFileSync(filePath, result, "utf8");
}

function scanFolder(dir) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const fullPath = path.join(dir, file);

    if (fs.statSync(fullPath).isDirectory()) {
      scanFolder(fullPath);
    } else if (file.endsWith(".js") || file.endsWith(".json") || file.endsWith(".md")) {
      replaceInFile(fullPath);
    }
  });
}

scanFolder(folder);
console.log("All RAJPOOT HACKER names replaced with RAJPOOT HACKER");
