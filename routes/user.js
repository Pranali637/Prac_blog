const express=require("express")
const User=require("../models/user.models.js")
const {createHmac}=require("crypto")
const { createTokenForUser } = require("../services/auth.services.js")
const {Loginrate,signupLimiter}=require("../middlewares/rateLimit.js")
const router=express.Router()
const logger=require("../logger.js")
const { sendEmail } = require("../services/mail.services.js")
router.post("/signin",Loginrate,async(req,res)=>{
    try {
        
    const {email,password}=req.body
    logger.info(`user entering credentials`);
    
    const demo=await User.findOne({email})
    //logger.info(`current the email address is ${demo.email}`);
    //console.log(demo);
    
    if(!demo){
        return res.render("signin",{
            error:"user not found"
        })
    }
    
    const salty= demo.salt;
    logger.info("Password hashing process is in working...")
    const hashedLoginPass=createHmac("sha256", salty).update(password).digest("hex")
            if(demo.password !== hashedLoginPass) {
                logger.error("wrong password")

            return res.render("signin",{
            error:"invalid password"
            
        })
                
    }
                const token=createTokenForUser(demo)
                res.cookie("token",token)
                logger.info(`${demo.name} logged successfully`);
                
                return res.redirect("/")

    } catch (error) {
        return res.render("signin",{
            error:"invalid username or password"
        })
    }
})


router.post("/signup",signupLimiter,async(req,res)=>{
    console.log(req.user);
    logger.info(`user passing signup credentials`);
    
    const {name,email,password}=req.body
    const user=await User.create({
        name,
        email,
        password,
}) 


logger.info(`Sending welcome email to ${user.email}`);
await sendEmail(user.email,"Welcome to Blogify 🎉",
    `
    <h2> Hello ${user.name},</h2>

    <p>Your Blogify account has been created successfully.</p>

    <p>Happy Blogging! 🚀</p>
    `)


    
return res.redirect("/signin")
})


router.get("/logout",(req,res)=>{
        console.log(`user loggedOut successfully`);

    return res.clearCookie("token").redirect("/")
})
module.exports=router