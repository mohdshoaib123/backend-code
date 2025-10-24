const sumHandle=require('./sum')
const requesthandler=(req,res)=>{
  if (req.url==='/'){

     res.write(`<html>
      <head><title>Practice set</title></head>
     <h1>welcome to Calculator</h1>
     <a href="/calculator">go to calculator</a>

    </html>` )
    return res.end();
  } 
  else if (req.url==='/calculator')
  {
    res.write(`<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>practic set</title>
</head>
<body>
  <h1>Here is the Calculator</h1>
  <form action="/calculate-result" method="POST" >
    <input type="text" placeholder="enter the number1" name="first">
     <input type="text" placeholder="enter the number2" name="second">
     <input type="submit" value="Sum">

  </form>
</body>
</html>`)
return res.end();
  }
  else if(req.url.toLowerCase()==="/calculate-result" && req.method==="POST"){
    sumHandle(req,res);
return res.end()
    


  }
  
  else {   res.write(`<html>
      <head><title>Practice set</title></head>
     <h1>404 Page Does not Exist</h1>
     <a href="/calculator">Go To Home</a>

    </html>` )
    return res.end();}
}
module.exports=requesthandler