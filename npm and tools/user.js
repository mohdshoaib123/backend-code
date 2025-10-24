const requesthandle=(req,res)=>{
  console.log(req.url)
  
  let num=10;
  if(num=5){
    console.log("true")
  }
  else{
    console.log("false")
  }
}
module.exports=requesthandle;