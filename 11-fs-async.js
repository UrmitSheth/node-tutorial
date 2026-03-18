const { readFile, writeFile } = require('fs');

readFile(
    './content/first.txt','utf8', (err, result) => {
        if(err){
            console.log(err);
            return;
        }
        const first = result;
        // console.log(result);

        readFile('./content/second.txt', 'utf8', (err, result) =>{
            if(err){
                console.log(err);
                return;
            }            
            const second = result;
            // console.log(result);

            writeFile('./content/result-async.txt',
                      `Here is the result: ${first}, ${second}`,
                    (err, result) => {
                        if(err){ 
                            console.log(err);
                            return;
                        }
                        console.log(result);
                        console.log('done with this task');
                    })
        })
    }
)

console.log('starting the next one');

// Note: This is an asynchronous way of reading and writing files.
//  It does not block the execution and allows other tasks to run while waiting for the file operations to complete.
//  This is generally more efficient, especially for larger files or when performance is a concern.