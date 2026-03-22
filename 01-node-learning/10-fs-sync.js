const { readFileSync, writeFileSync } = require('fs');
console.log('start');
const first = readFileSync('./content/first.txt', 'utf8');
const second = readFileSync('./content/second.txt', 'utf8');
console.log(first, second);

writeFileSync(
    './content/result-sync.txt',
    `Here is the result: ${first}, ${second}`,
    { flag: 'a' }  
);

console.log('done with this task');
console.log('starting the next one');

// Note: This is a synchronous way of reading and writing files.
//  It blocks the execution until the operation is complete.
//  For larger files or when performance is a concern, 
// consider using asynchronous methods like readFile and writeFile instead.
