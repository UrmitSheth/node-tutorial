const http = require('http');

const server = http.createServer((req, res) => {
    res.write('Hello bhai server chal raha hai');
    res.end();
})

server.listen(5000, () => {
    console.log('Server is listening on port 5000...');
})