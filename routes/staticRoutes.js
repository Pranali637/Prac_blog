const express=require("express")
const { checkLoggedIn } = require("../middlewares/user")
const blog=require("../models/blog.models.js")
const Comment = require("../models/comment.models.js")
const router=express.Router()

router.get("/",checkLoggedIn,async(req,res)=>{
    const totalBlogs=await blog.countDocuments();
    
const page=Number(req.query.page) || 1;
let limit=2;
const skip=(page-1)*limit;
const totalPages=Math.ceil(totalBlogs/limit)
const allBlogs = await blog.find({}).skip(skip)
    .limit(limit);


return res.render("home",{
    currentpage:page,
        user:req.user,
        blogs:allBlogs,
        totalPages:totalPages,
    })
})
router.get("/signin",async(req,res)=>{
    return res.render("signin")
})

router.get("/signup",async(req,res)=>{
    return res.render("signup")
})

router.get("/addBlog",checkLoggedIn,(req,res)=>{
    return res.render("addBlog",{
        user:req.user,
    })
})


module.exports=router
