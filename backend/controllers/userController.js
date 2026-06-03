const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.userRegister = async (req, res) => {

    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields"
            });
        }

        const user = await User.create(req.body);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
exports.userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found!"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password!"
            });
        }

        const payload = {
            userId: user._id,
            userRole: user.role
        }

        const token = await jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "30m" });

        const userObject = user.toObject();

        delete userObject.password;

        res.status(200).cookie("token", token).json({
            success: true,
            message: "User logged successfully",
            user: userObject
        });


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
exports.userLogout = async (req, res) => {
    try {
        res.status(200).clearCookie("token").json({
            success: true,
            message: "User loggedout successfully!"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}