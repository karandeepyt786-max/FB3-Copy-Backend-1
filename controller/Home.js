const path=require('path')

exports.Home=(req,res)=>{
    res.send({msg:"hlo"})
    res.send("hlo")
}

// exports.Home=(/.*/,(req,res)=>{
//     res.sendFile(path.join(__dirname,"../"))
// })