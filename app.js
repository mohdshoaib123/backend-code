const http=require("http");
const server=http.createServer()



  const PORT=3000;
server.listen(PORT,()=>{
  console.log(`server are listening on port${PORT}`)
})