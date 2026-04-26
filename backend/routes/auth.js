const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

router.post("/signup", async(req,res)=>{
 const {firstName,lastName,email,password}=req.body;

 if(!firstName || !lastName || !email || !password){
   return res.json({msg:"All fields required"});
 }

 const userExist = await User.findOne({email});
 if(userExist) return res.json({msg:"Email already exists"});

 const hash = await bcrypt.hash(password,10);

 const newUser = new User({
   firstName,
   lastName,
   email,
   password:hash
 });

 await newUser.save();

 res.json({msg:"Signup Success"});
});


router.post("/signin", async(req,res)=>{
 const {email,password}=req.body;

 const user = await User.findOne({email});

 if(!user) return res.json({msg:"User not found"});

 const isMatch = await bcrypt.compare(password,user.password);

 if(!isMatch) return res.json({msg:"Wrong Password"});

 res.json({msg:"Login Success"});
});

module.exports = router;