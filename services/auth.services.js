const jwt=require("jsonwebtoken")
const secret="jkdsk%^%4320"
function createTokenForUser(user){
    const payLoad={

        _id:user._id,
        email:user.email,
        role:user.role,
        profileImageUrl:user.profileImageUrl,

    } 
    const token =jwt.sign(payLoad,secret)
    return token
}

function validateToken(token){
    const payload=jwt.verify(token,secret)
    return payload
}

module.exports={
    createTokenForUser,
    validateToken
}