const { randomInt } = require("crypto");
const fs = require("fs");
const path = require("path");
const currPath = path.join(__dirname, "input");
let textIn = [];
let i = 0;
let strRes = "";


function buildInputFiles() {
  const maxCount = 3;
  for (let i = 0; i < maxCount; i++) {
    let fileName = path.join(currPath, i + 1 + ".txt");
    const maxRow = 1 + randomInt(maxCount * 2);
    let str = "";
    for (let j = 1; j <= maxRow; j++)
      str += String.fromCharCode(97 + (i % 26)) + j + "\n";
    str = str.substring(0, str.length - 1);
    fs.writeFileSync(fileName, str);
  }
}

function readInputFile() {
  let fileObjs = fs.readdirSync(currPath, { withFileTypes: true });
  const allLines = [];
  const indexes = [];

  fileObjs.forEach((file) => {
    if (path.extname(file.name) == ".txt") {
      const tmpPath = path.join(currPath, file.name);
      let tmpText = fs.readFileSync(tmpPath, "utf-8");
      textIn = tmpText.split("\n");
      console.log("file" + file.name);
      allLines[i] = textIn;
      indexes[i] = 0;
      i++;
    }
  });

  let count = 1;


  while (hasLines(allLines, indexes)) {
    i = 0;


    while (i < allLines.length) {
      let taken = 0;

      while (taken < count && indexes[i] < allLines[i].length) {

        strRes += allLines[i][indexes[i]] + "\n";
        indexes[i]++;
        taken++;
      }
      i++;
    }
    count++;
  }


  const outPath = path.join(__dirname, "fileOut.txt");
  fs.writeFileSync(outPath, strRes);
}


function hasLines(allLines, indexes) {
  let fileIndex = 0;
  let hasMore = false;

  while (fileIndex < allLines.length && !hasMore) {
    if (indexes[fileIndex] < allLines[fileIndex].length) hasMore = true;
    fileIndex++;
  }

  return hasMore;
}

buildInputFiles();
readInputFile(); v