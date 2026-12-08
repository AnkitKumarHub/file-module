import fs from "node:fs";

//* Write a file
fs.writeFile("text.txt", "Hello World", (err) => {
  if (err) {
    console.log(err);
  }

  console.log("File created successfully");
});

//* Read a file
fs.readFile("text.txt", "utf8", (err, data) => {
  if (err) {
    console.log(err);
  }

  console.log(data);
});

//* But in the async way we have to use a callback function to get the data -> not a good practice ? ->> Problem: callBack Hell
fs.readFile("a.txt", "utf-8", (err, data) => {
  fs.writeFile("b.txt", data, (err) => {
    fs.appendFile("b.txt", "\nDone", (err) => {
      fs.unlink("a.txt", (err) => {
        console.log("a.txt deleted!!");
      });
    });
  });
});
