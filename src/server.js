const http = require('http');

const PORT = process.env.PORT || 3000;
const { route } = require('./router');

const server = http.createServer((req, res) => {
   const start = Date.now();
   res.on('finish', () => {
     const ms = Date.now() - start;
       console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${ms}ms`);
       });  
    route(req, res);
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});