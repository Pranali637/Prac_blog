const express = require("express");
const multer = require("multer");
const path = require("path");
const blog=require("../models/blog.models.js");
const { commentLimiter } = require("../middlewares/rateLimit.js");
const Comment=require("../models/comment.models.js");
const { checkLoggedIn } = require("../middlewares/user.js");
const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "../public/uploads"));
    },

    filename: function (req, file, cb) {
        const filename = `${Date.now()}-${file.originalname}`;
        cb(null, filename);
    },
});

const upload = multer({ storage });

router.post("/addBlog",
    upload.single("coverImageUrl"),
    async (req, res) => {

        console.log(req.body);
        console.log(req.file);

        const { title, body} = req.body;

        const blogData = await blog.create({
    title,
    body,
    coverImageUrl: `/uploads/${req.file.filename}`,
    createdBy: req.user._id,
});

        res.redirect("/");
    }
);


router.post("/comment/:id",commentLimiter,async(req,res)=>{

    const blogs=await blog.findById(req.params.id)
    const comments=await Comment.create({
    content:req.body.comment,
    createdBy:req.user._id,
    blogId:req.params.id

   })

   return res.redirect(`/blog/${req.params.id}`)
})


router.get("/:id",async(req,res)=>{
const blogs=await blog.findById(req.params.id).populate("createdBy")


const comments=await Comment.find({
    blogId:req.params.id,
}).populate("createdBy")

return res.render("blog",{
    blog:blogs,
    user:req.user,
    Comment:comments,
})
})


// router.post("/:id",async(req,res)=>{
//     const 
// })
module.exports = router;