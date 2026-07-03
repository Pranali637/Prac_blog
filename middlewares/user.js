const { validateToken } = require("../services/auth.services")


function checkLoggedIn(req,res,next){
    //console.log(req.cookies);
    
    const token=req.cookies?.token
    if(!token){
        req.user=null
        res.locals.user=null
        return next()     //if not token , then go next 
    }
    
    const payload=validateToken(token)
    
    //console.log(payload);
    res.locals.user=payload
    req.user=payload

    next()

}
 


module.exports={
    checkLoggedIn,
   
}