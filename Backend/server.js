require('dotenv').config()

const app=require('./src/app.js')
const connectTODB=require("./src/db/db.js")


connectTODB()


app.listen(8000,(req,res)=>{
    console.log("server is listening on 8000")
}) 