const fs = require("fs");
/*
writeFileSync overwrite a file and if it doesnt exists, create the file

appendFileSync: adds a file that exists

readFileSynce: reads the content of the file

unlinkSync: deletes the file
*/

fs.writeFileSync("text.txt", "Hello from node.js");

const data = fs.readFileSync("text.txt", "utf-8");
console.log(data);

fs.appendFileSync("text.txt", '\n I am a full-stack software developer \n I work with an American company that pays me $150000 annually')

// fs.unlinkSync("text.txt")