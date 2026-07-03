const express=require("express")
const { connectDB } = require("./connection")
const path=require("path")
const userRouter=require("./routes/user.js")
const staticRouter=require("./routes/staticRoutes")
const blogRouter=require("./routes/blog.js")



const app=express()
const cookieparser=require("cookie-parser")
const { checkLoggedIn } = require("./middlewares/user.js")
const port=9000

app.use(express.urlencoded({extended:false}))
app.use(cookieparser())
app.use(express.static(path.resolve("./public")))

app.set("view engine", "ejs");
app.set("views", path.join("views"));

//app.use(checkLoggedIn);

app.use("/user",userRouter)
app.use("/blog",checkLoggedIn,blogRouter)
app.use("/",staticRouter)
//app.use("/comment",checkLoggedIn,comRouter)

connectDB()
.then(()=>
    console.log("mongodb Connected")
    
)
.catch((err)=>
     console.log("error",err)
)

app.listen(port,()=>{
    console.log(`the server started on ${port}`);
    
})
