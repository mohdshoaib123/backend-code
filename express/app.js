// core module
// local module
const requesthandle=require('./user')
const express=require('express');
const app=express();
app.get( '/', (req,res,next)=>{
   res.send('<h1>response send from third middleware</h1>')
  console.log("come in first  middleware",req.url,req.method);
  next()
  
}) 

app.get('/hello',(req,res,next)=>{
    //  res.send('<h1>response send from third middleware</h1>')
  console.log("come in second middleware: hello",req.url,req.method);
  // next();
})
app.get( '/', (req,res,next)=>{

  console.log("come in third middleware",req.url,req.method);
  
}) 
const PORT=3003;
app.listen(PORT,()=>{
  console.log(`server are listening ${PORT}`)
})