import nodemailer from 'nodemailer'

let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "aakhilp98@gmail.com",
        pass: "yqhn woya dknr vbdq"
    }
});

let mailOptions = {
    from: "aakhilp98@gmail.com",
    to: "work47489@gmail.com",
    subject: "Sending a  Email using Node.js code",
    text: "Please confirm your mail address by clicking below link"
}

transporter.sendMail(mailOptions, (err, info) => {
    if(err){
        console.log("Error in mail sending", err.message);
    } 
    else{
        console.log("Email Send Completed", info.response);
    }
})