const rateLimit=require("express-rate-limit")
const Loginrate = rateLimit({
    windowMs: 20 * 1000,
    max: 3,
message:"too many attempt , try again later",
standardHeaders:true,
legacyHeaders:false
});

const signupLimiter=rateLimit({
    windowMs:2*60*1000,
    max:10,
    message:"too many attempt , try again later",
    
})
const commentLimiter=rateLimit({
    windowMs:2*60*1000,
    max:10,
    message:"too many attemps",
   
})

module.exports={
    Loginrate,
    signupLimiter,
    commentLimiter
}