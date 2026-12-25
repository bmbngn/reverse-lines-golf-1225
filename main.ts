import fs from "fs";
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
let answer = "";
for (let start = 0; start < text.length;) {
  let end = text.indexOf("\n", start);
  if (end < 0) end = text.length;
  answer += [...text.slice(start, end)].reverse().join("") + "\n";
  start = end + 1;
}
fs.writeFileSync("/output/" + file.slice(0, -2) + "out", answer);
