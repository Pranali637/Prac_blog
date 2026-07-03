const mongoose=require("mongoose")
const comSchema=new mongoose.Schema({
    content:{
        type:String,
        required:true,
    },
     createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    blogId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    }
})

const Comment=mongoose.model("comment",comSchema)
module.exports=Comment