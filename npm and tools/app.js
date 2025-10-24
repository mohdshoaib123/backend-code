const http=require('http');
const requesthandle=require("./user")


const server=http.createServer(requesthandle);

const PORT=3004;
server.listen(PORT,()=>{
  console.log(`server are listening ${PORT}`)
})