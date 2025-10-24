const fs=require('fs')
const sumHandle=(req,res)=>{
console.log("it is sumhandle function")

const body=[];
req.on('data',chunk=>body.push(chunk))
req.on('end',()=>{
  const bodystr=Buffer.concat(body).toString();
  console.log(bodystr)
  const params=new URLSearchParams(bodystr);
  console.log(params)
  const bodyObj=Object.fromEntries(params);
  console.log(bodyObj)
   const result=Number(bodyObj.first)+Number(bodyObj.second);
  console.log(result)
  fs.writeFile('user.text',JSON.stringify(result),error=>{
    console.log("data written successfully");
    res.statusCode=302;
    res.setHeader('Location','/')
     return res.end();

  });
 
  
   
})
 
}
module.exports=sumHandle