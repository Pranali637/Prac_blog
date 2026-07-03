const mongoose=require("mongoose")
const {createHmac,randomBytes}=require("crypto")

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    salt:{
        type:String,
        
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true,
        enum:["user","admin"],
        default:'user'
    },
    profileImageUrl:{
        type:String,
        default:"/images/moon4.jpg"
    }
})

userSchema.pre("save", async function () {
    const user = this;

    // Hash only if password is new or modified
    if (!user.isModified("password")) {
        return 
    }

    const salt = randomBytes(16).toString("hex");

    const hashedPassword = createHmac("sha256", salt)
        .update(user.password)
        .digest("hex");

    user.salt = salt;
    user.password = hashedPassword;

    
});
const User=mongoose.model("user",userSchema)
module.exports=User;