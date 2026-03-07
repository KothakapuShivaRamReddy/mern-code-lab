const express=require("express");
const app=express()
 const productRouter=express.Router();
 const userRouter=express.Router();
 productRouter.get("/list",(req,res)=>{
    res.send("product list");
 })
userRouter.get("/list",(req,res)=>{
    res.send("user list");
 });


app.use("/products",productRouter);
app.use("/users",userRouter);
app.listen(8080,()=>{
    console.log("server started");
})