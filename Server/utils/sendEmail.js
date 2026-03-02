import nodemailer from 'nodemailer'

const sendVerificationMail = async (userEmail, purpose, subjectLine, verificatiionUrl) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER || "aakhilp98@gmail.com",
            pass: process.env.EMAIL_USER_PASS || "yqhn woya dknr vbdq"
        }
    });

    const mailOptions = {
    from: `Authenticator APP : ${process.env.EMAIL_USER || "aakhilp98@gmail.com"}`,
    to: userEmail,
    subject: subjectLine,
    html: `
       <h2>Welcome To Authenticator App</h2>
       <p> click the link below to ${purpose}</p>
       <a href=${verificatiionUrl}> ${purpose} </a>
       <p>This link expire after 30 minutes </p> `
}

try {
    await transporter.sendMail(mailOptions)
    console.log("Verification email send to : ", userEmail);
} catch (error) {
    console.log("Failed to send verification Email",error);
}
}

export {sendVerificationMail};