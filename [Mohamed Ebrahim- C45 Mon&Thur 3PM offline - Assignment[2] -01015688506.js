// 1-
const { Console, error } = require("console");
const path = require("path");
console.log({ file: __filename, Dir: __dirname });
// 2-
console.log(path.basename("E:/route/sec3/test/reprt.pdf"));
// 3-
console.log(
  path.format({
    dir: "/folder",
    name: "app",
    ext: ".js",
  })
);
// 4-
console.log(path.extname("E:/route/sec3/test/main.js"));
// 5-
console.log(path.parse("/home/app/main.js"));
// 6-
console.log(path.isAbsolute("/home/user/file.txt"));
// 7-
console.log(path.join("src", "components", "App.js"));
// 8-
console.log(path.resolve("./index.js"));
// 9-
console.log(path.join("/folder1", "folder2/file.txt"));
// 10-
 const fs = require("fs");
const filepath = path.resolve("./date.txt");
fs.unlinkSync(filepath);
console.log(filepath);

// 11-
function createFolderSync(folderPath) {
  try {
    fs.mkdirSync(folderPath);
    console.log("Success");
  } catch (err) {
    console.error("Error creating folder:", err);
  }
}
createFolderSync("./newFolder");
// 12-
const EventEmitter = require("events");

function startevent() {
  const emitter = new EventEmitter();

  emitter.on("start", () => {
    console.log("Welcome event triggered!");
  });
  emitter.emit("start");
}

startevent();

// 13-
const emitter = new EventEmitter();
emitter.on("login", (username) => {
  console.log("User logged in:" + username);
});
emitter.emit("login", "Ahmed");

// 14-
const filepaths = path.resolve("./dataa.txt");
fs.readFile(filepaths, { encoding: "utf-8" }, (error, dataa) => {
  if (error) {
    return console.log(error);
  }
  console.log(dataa);
});
// 15-
fs.writeFile("./async.txt", "Async save", (err) => {
  if (err) console.error(err);
  else console.log("File written successfully.");
});

// 16-
console.log(fs.existsSync("./node.txt"));

// 17-
const os = require("os");

function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}

console.log(getSystemInfo());
