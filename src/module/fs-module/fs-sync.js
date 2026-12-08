import fs from 'node:fs';

//1. WRITE - Write to a file synchronously.
// This method creates a file if it does not exist, and overwrites the file if it does exist

// fs.writeFileSync("text.txt", "Hello from sync fs module!");  //3rd param is optional, it is the encoding of the file.

//2. READ - Read from a file synchronously.
// This method reads the entire contents of a file and returns it as a string.

// const data = fs.readFileSync("text.txt", "utf8");  //by default it is in binary format, so we need to specify the encoding utf-8
// console.log(data);

//3. APPEND - Append to a file synchronously.
// This method appends the given content to the end of the file.
// fs.appendFileSync("text.txt", "\nThis is about appending to a file synchronously."); 

//4. DELETE - Delete a file synchronously.
// This method deletes the file.
// fs.unlinkSync("text.txt");

//Creating folder synchronously.
// fs.mkdirSync("new-folder");
// fs.mkdirSync("new-folder/sub-folder");

//line - 24 if there is no folder with name "new-folder", and you want to create sub-folder inside it, it will throw an error.
//To avoid this, you can use the mkdirSync method with the recursive option.

// fs.mkdirSync("new-folder/sub-folder", { recursive: true }); //this will create the folder if it does not exist.

//* Rename a file or folder
// fs.renameSync("text.txt", "text-new.txt");

//* Copy a file or folder
fs.cpSync("text.txt", "text-copy.txt"); //here you can set recursve: true to copy the folder and its contents.

//* Delete a folder 
fs.rmdirSync("new-folder"); //this will delete the folder and its contents.


