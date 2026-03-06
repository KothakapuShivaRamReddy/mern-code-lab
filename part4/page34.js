import express from "express";
import session from "express-session";
import expressLayouts from "express-ejs-layouts";
const app=express();
app.set("view engine","ejs");
app.use(express.static("public"));
app.set("views","views")
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(
    session({
        secret:"mySecretKey", //used to sign the session id
        resave:false,
        saveUninitialized:false,

    })
)
app.use(expressLayouts)
app.set("layout","layout")

const users=[
    { name:"shiva",email:"shivakothakapu191818@gmail.com", password:"1234"},
    {name:"reddy" ,email:"kothakapushiva94@gmail.com",password:"1235"},


]
app.get("/lg",(req,res)=>{
    res.render("login",{ error: null });
})
app.post("/lg",(req,res)=>{
     const {email,password}=req.body;
     const  user=users.find((user)=>user.email===email);
     if(user){
        if(user.password===password){
            console.log(req.session.cookie);
            req.session.user=user;//check in browser by inspectin
            res.redirect("/");
        }else{
            res.render("login",{error:"user not found"});

        }
     }else{
        res.render("login",{error:"user not found"});

     }

    // console.log(email);
   
//     res.redirect("/");
})
app.get("/rg",(req,res)=>{
   

   res.render("register");

});
app.post("/rg",(req,res)=>{
    //users=[...users,req.body];
     const {name,email,password}=req.body;

     const newuser={
        name,
        email,
        password,
     }
     users.push(newuser);

     res.redirect('/');
     


})
app.get("/",(req,res)=>{

    if(!req.session.user){
        res.redirect("/lg");

    }
    res.render("dashboard",{users});
})
app.listen(8080,()=>{
    console.log("server started");}
);
