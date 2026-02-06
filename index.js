const express=require("express");
const app=express();
const path=require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require('method-override');


const port =3000;

app.set("view engine" ,"ejs");
app.set("views" ,path.join (__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride('_method'));

let posts=[
    { 
        id:uuidv4(),
        name:"shreyash",
        content:"love your mother and father",
     
    },

     { 
        id:uuidv4(),
        name:"yash",
        content:"Bharat matha ki jay",
     
    },

     { 
        id:uuidv4(),
        name:"saheb",
        content:"I love payal",
     
    },


]

app.listen(port,()=>{
    console.log("server work on port 3000");
})

app.get("/posts",(req,res)=>{
    res.render("home.ejs",{posts});
})

app.get("/posts/new",(req,res)=>{
    res.render("form.ejs");
})
app.post("/posts/new",(req,res)=>{
    let {name,content}=req.body;
    let id=uuidv4();
   
    posts.push({id,name,content});
    res.redirect("/posts");
})

app.delete("/posts/delete/:id",(req,res)=>{
    let {id}=req.params;
    posts = posts.filter((p)=> p.id !== id);
    res.redirect("/posts");

})


app.get("/posts/edit/:id",(req,res)=>{
    let {id} =req.params;
    post=posts.find((p)=>id===p.id);
    res.render("newform.ejs",{post});
})

app.patch("/posts/edit/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>id===p.id);
    let newc=req.body.content;
    post.content=newc;
    res.redirect("/posts");
})
app.get("/posts/:id",(req,res)=>{
   let{id}=req.params;
   let post=posts.find((p)=>id===p.id);
   res.render("see.ejs",{post});
})

