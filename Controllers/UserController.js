const User = require('../models/UserSchema');
const dotenv = require('dotenv');
dotenv.config();
const bycrpt = require('bcrypt');
const Jwt = require('jsonwebtoken');
//Signup Controller
const SignupController = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        //validation
        const userExist = await User.findOne({ email: email });
        if (userExist) return res.status(400).json({ message: "User already exists" });

        const saltValue = 5;
        const hashedPassword = await bycrpt.hash(password, saltValue);
        const newUser = await new User({ name, email, password: hashedPassword });
        await User.create(newUser);
        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
}

//Login Controller
const LoginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const TrueUser = await bycrpt.compare(password, user.password)
        if (!TrueUser) {
            return res.status(401).json({ message: "Invalid Credentials" });
        }
        const token = Jwt.sign({email} , process.env.SECRET_KEY ,{expiresIn:"1h"})
        res.json({ message: "Login Successful",Token:token });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
}

//esporting the Controllers
module.exports = { SignupController, LoginController };