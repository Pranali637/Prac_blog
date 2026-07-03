require("dotenv").config();
const nodemailer=require("nodemailer")
const transporter=nodemailer.createTransport({
    service:"gmail",
auth:{
    user:process.env.EMAIL,
    pass:process.env.EMAIL_PASSWORD,
}
})

async function sendEmail(to ,subject,html,name){
const mailoptions={
from:process.env.EMAIL,
to:to,
Subject:subject,
html:html,

}
await transporter.sendMail(mailoptions)
}

module.exports={
    sendEmail,
}