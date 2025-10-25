const express=require("express");
const app=express();
  app.use('/',(req,res,next)=>{
    console.log("it is first dummy")
    next()
  })
  app.use('/',(req,res,next)=>{
    console.log("it is second dummy")
    next()
  })
  // app.use('/',(req,res,next)=>{
  //   console.log("it is third router");
  //   res.send('<h1>welcome to complete coding</h1>')
  // })
  app.get('/',(req,res,next)=>{
    console.log("it is 1 get method")
  })
 app.get('/contact-us',(req,res,next)=>{
    console.log("handle contact-us ",req.method)
    res.send(`<h1>please give your detail</h1>
      <form action="/contact-us" method="POST">
      <input type="text" name="username" placeholder="enter your name"/>
       <input type="email" name="email" placeholder="enter your email"/>
       <input type="submit"/>
      </form>`)
  })
  app.post('/contact-us',(req,res,next)=>{
console.log(`handling for POST request${req.method}`)
res.send("<h1>thanks for giving your details</h1>")
  })


const PORT=3000;
app.listen(PORT,()=>{
  console.log(`server on listening on ${PORT}`)
})