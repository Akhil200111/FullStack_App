import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from 'bcryptjs'

const app = express();
dotenv.config();
const PORT = process.env.PORT || 5000;

const corsOption = {
  origin: ["http://localhost:5173", "http://myecompage.com"],
};


// Connect to Mongodb
const conn = mongoose.connect(process.env.MONGO_URI, {dbName: "SessionAuth"})
    .then( () => console.log("Connected to MongoDB :"))
    .catch( (error) => console.log("Error connection to MongoDB", error))

    // User Model
  const userSchema = new mongoose.Schema({
    Name: String,
    Email: String,
    Password: String
  })

  const User = mongoose.model("User", userSchema)

//   middlewares
app.use(cors(corsOption));
app.use(express.json())

// routes
app.get("/api/user", (req, res) => {
  const user = { id: 1123, name: "TOM", phone: 1234567890 };
  res.send(user);
});

// Route: Create Account
app.post("/api/register",async (req, res) => {
  const { Name, Email, Password } = req.body;
  if (!Email || !Password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    const ExistingUser = await User.findOne({Email: Email})
    if(ExistingUser){
        return res.status(400).json({error: "User already exists"})
    }

    const  salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(Password, salt)

    const newUser = new User({Name, Email, Password: hashedPassword})
    await newUser.save();
    res.status(200).json("User Registration Completed")
  } catch (error) {
    console.log("Error registrating user", error);
    res.status(500).json({error:"Internal Server Error"})

  }
  // res.send({
  //     message: "Account creation completed"
  // })
});

// Route : User Login
app.post('/api/login',async (req, res) => {
  try {
    const {Email, Password} = req.body
    if(Email === "" || Password === ""){
        return res.status(400).json({error: "Email and Password are required"})
    } else{
        const existingUser = await User.findOne({Email})
        if(!existingUser){
            return res.status(401).json({error: "User not Found"})
        }
        const isPasswordId = await bcrypt.compare(Password, existingUser.Password)
        if(!isPasswordId) {
            return res.status(401).json({error: "Invalid Password"})
        }

        
    }
  } catch (error) {
    
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
