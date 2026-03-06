import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt, { genSalt } from "bcryptjs";
import session from "express-session";
import MongoStore from "connect-mongo";
import User from "./models/User.js";
import crypto from "crypto";
import { error, timeStamp } from "console";
import { sendVerificationMail } from "./utils/sendEmail.js";
import passportConfig from "./config/myPassport.js";
import passport from "passport";

const app = express();
dotenv.config();
const PORT = process.env.PORT || 5000;

const corsOption = {
  origin: ["http://localhost:5173", "http://myecompage.com"],
};

// Connect to Mongodb
const conn = mongoose
  .connect(process.env.MONGO_URI, { dbName: "SessionAuth" })
  .then((res) => console.log(`Connected to MongoDB : ${res.connection.name}`))
  .catch((error) => console.log("Error connection to MongoDB", error));

// User Model

//   middlewares
app.use(cors(corsOption));
app.use(express.json());

// Session
app.use(
  session({
    secret: process.env.SESSION_SECRET || "MydemosecretKey",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collection: "sessions",
      dbName: "SessionAuth",
    }),
    cookie: {
      httpOnly: true,
      secure: process.env.MODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24, //1day
    },
  }),
);

// PASSPORT AUTHENTICATION
passportConfig(app);

app.get("/auth/google", 
  passport.authenticate("google", {
  scope: ["profile", "email"],
})
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "http://localhost:5173/loginerror",
    successRedirect: "http://localhost:5173/profile",
  }),
);

// routes
app.get("/api/user", (req, res) => {
  const user = { id: 1123, name: "TOM", phone: 1234567890 };
  res.send(user);
});
// API routes
// Route: Create Account
app.post("/api/register", async (req, res) => {
  const { Name, Email, Password } = req.body;
  if (!Email || !Password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    const ExistingUser = await User.findOne({ Email: Email });
    if (ExistingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(Password, salt);
    // console.log(hashedPassword);

    // generate a secure token
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const newUser = new User({
      Name,
      Email,
      Password: hashedPassword,
      verificationToken,
      verifyTokenExpiry: Date.now() + 60 * 1000, //30min
    });
    await newUser.save();
    console.log("User Added on DB");

    // send a verification email
    const verificationUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/verify/verify-email?token=${verificationToken}`;
    await sendVerificationMail(
      Email,
      "verify Email",
      "User Email Verification",
      verificationUrl,
    );

    res.status(200).json("User Registration Completed");
  } catch (error) {
    console.log("Error registrating user", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
  // res.send({
  //     message: "Account creation completed"
  // })
});

// Route : Verify-Email
app.get("/api/verify-email", async (req, res) => {
  const { token } = req.query;
  if (!token) return res.status(400).json({ error: "No Token Provided" });
  try {
    const user = await User.findOne({ verificationToken: token });
    if (!user) {
      return res.status(400).json({ message: "Token expired..." });
    }

    if (user.verificationToken && user.verifyTokenExpiry < new Date()) {
      // user.verificationToken = undefined
      // user.verifyTokenExpiry = undefined
      // await user.save()

      await user.deleteOne({ _id: user._id });

      return res.status(400).json({
        error: "Verification token expired, please register again....!",
      });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verifyTokenExpiry = undefined;
    await user.save();

    return res.status(200).json({ message: "Email verified successfully...." });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Server Error!" });
  }

  // console.log("Token in verify Email === ", token);
});

// Route : User Login
app.post("/api/login", async (req, res) => {
  try {
    const { Email, Password } = req.body;
    if (Email === "" || Password === "") {
      return res.status(400).json({ error: "Email and Password are required" });
    } else {
      const existingUser = await User.findOne({ Email });
      if (!existingUser) {
        return res.status(401).json({ error: "User not Found" });
      }

      // check if email is verified
      if (!existingUser.isVerified) {
        return res.status(403).json({
          error: "Email not Verified",
          message: "Please verify your email before login...",
        });
      }

      const isPasswordId = await bcrypt.compare(
        Password,
        existingUser.Password,
      );
      if (!isPasswordId) {
        return res.status(401).json({ error: "Invalid Password" });
      }

      req.session.user = {
        id: existingUser._id,
        email: existingUser.Email,
        name: existingUser.Name,
        role: "user",
      };

      res.json({ message: "Logged in Successfully" });
    }
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Send password Reset mail
app.post("/api/password-reset-link", async (req, res) => {
  try {
    const { email } = req.body;
    // console.log(email);
    if (!email) {
      return res.status(400).json({ error: "Invalid Input" });
    }
    const existingUser = await User.findOne({ Email: email });
    if (!existingUser) {
      return res
        .status(401)
        .json({ error: "User Not Found.. Please Check Email" });
    }
    // password reset verification
    const forgotPasswordToken = crypto.randomBytes(32).toString("hex");
    const forgotPasswordUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/reset/reset-password?token=${forgotPasswordToken}`;

    // console.log("forgotPassword", forgotPasswordUrl);
    existingUser.passwordResetToken = forgotPasswordToken;
    await existingUser.save();

    sendVerificationMail(
      email,
      "Reset Your Password",
      "Reset Password",
      forgotPasswordUrl,
    );

    return res
      .status(200)
      .json({ message: "Reset Password Send Successfully" });
    // console.log("Password Reset called from", email);
    // res.send()
  } catch (error) {
    return res.status(500).json({ error: "Server Error" });
  }
});

app.post("/api/reset-password", async (req, res) => {
  const { password, token } = req.body;

  try {
    if (password === "" || token === "")
      res.status(400).json({ error: "Password and Token are required " });

    const updatedPasswordUser = await User.findOne({
      passwordResetToken: token,
    });

    // console.log(updatedPasswordUser);

    if (!updatedPasswordUser) {
      res.status(400).json({ error: "Token Expired" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    updatedPasswordUser.Password = hashedPassword;

    updatedPasswordUser.passwordResetToken = undefined;
    updatedPasswordUser.save();

    res.status(200).json({ message: "User Password Updated Successfully" });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
});

function isAuthenticated(req, res, next) {
  if (req.session.user || req.user) {  // accept both Google and manual login
    next();
  } else {
      res.status(401).json({
      error: "Not Authenticated",
    });
  }
}

app.get("/api/profile", isAuthenticated, (req, res) => {
  // console.log("Profile route requested ==", req.session.user);
  let userData;
  // coming from passport(Google)
  if(req.user){
     userData = {
      id: req.user._id,
      name: req.user.Name,
      email: req.user.Email,
      profile: req.user.ProfilePicture,
      authType: "google"
     }
  }
  // coming from manual login
  else if(req.session.user){
    userData = {
      ...req.session.user,
      authType: "email"
    }
  } else {
    return res.status(401).json({error: "Not Authenticated!"})
  }

  return res.json({
    message: "Got A Profile",
    user: userData
  })
  // res.json({
  //   message: "This is a protected Route",
  //   user: req.session.user,
  // });
});

// Logout api
app.post('/api/logout', ()=> {
  
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
