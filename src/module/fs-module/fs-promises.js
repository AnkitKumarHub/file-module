import fs from 'node:fs/promises'

//you can go via gloabal level await or via the async-await method 

//* Write File
// await fs.writeFile('promises.txt', "Hello from the promises!")

//* Read File
const data = await fs.readFile("promise.txt", 'utf-8') 
console.log(data);