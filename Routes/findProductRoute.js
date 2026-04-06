const express=require('express');
const router=express.Router();
const findproduct=require('../controller/findProductController')

console.log("request came");

router.post('/find', findproduct);


module.exports=router;  

