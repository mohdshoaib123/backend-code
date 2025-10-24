const http=require("http");
const requesthandler=require('./user');


const server=http.createServer(requesthandler);

const port=3000
server.listen(port,()=>{
  console.log(`server are listening on port ${port}`)
})
