const fs=require("fs");
const  requesthandler=(req,res)=>{
  console.log(req)
  if(req.url==="/Home")
{
  res.write('<h1>it is a Home</h1>')
}

  
  else{  res.write(`
    <html lang="en">
<head>
  
    <title>Document</title>
</head>
<body>
  
    <nav>
      <ul>
        <li><a href="/Home">Home</a></li>
        <li><a href="/Men">Men</a></li>
        <li><a href="/Women">Women</a></li>
        <li><a href="/kids">kids</a></li>
        <li><a href="/cart">Cart</a></li>
      </ul>
    </nav>
</body>
</html>`)}
  }
module.exports=requesthandler