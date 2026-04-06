const express= require ('express');
const cors=require("cors");
const findProductRoute=require('./Routes/findProductRoute')

const app=express ();
app.use(express.json());
app.use(cors());

console.log("hnn")


app.use("/findproduct", findProductRoute);

const PORT=4004;
app.listen(PORT, ()=>{  
    console.log("server run on the port- ",PORT);
});
