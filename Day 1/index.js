const fs = require('fs')
let productDB=[]
const data = fs.readFile('products.json','utf-8',(err,data)=>{
if(err){
console.log("Error in readfiless")
}
productDB = JSON.parse(data)
})

const http= require('http')

const server= http.createServer((req,res)=>
{
    let Filt= req.url.split("/")
    if(req.url=="/products"){
      res.write(JSON.stringify(productDB));
    }
   else if(Filt.length==3 && Filt[1]=="products"){
        console.log()
        let index =Filt[2]-1
        res.write(JSON.stringify(productDB[index]))
    }
    else{
        res.write("Error")
    }
// res.write("Surprise :)")
res.end()

})
server.listen(5000,()=>{
    console.log("كل الأمور علي ما يرام")
})
