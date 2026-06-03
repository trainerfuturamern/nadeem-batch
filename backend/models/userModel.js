const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        minlength: [2, "Fullname should contain min 2 characters"],
        maxlength: [50, "Fullname shouldn't exceed 50 characters"],
        required: [true, "Please enter fullname"]
    },
    email: {
        type: String,
        required: [true, "Please enter email"],
        unique: [true, "Email already exists"]
    },
    password: {
        type: String,
        required: [true, "Please enter password"],
    },
    role:{
        type: String,
        enum:["admin", "seller", "user"],
        default:"user"
    },
    status:{
        type: Boolean,
        default:true
    }
});

userSchema.pre("save", async function(){

    if(!this.isModified("password")) return

    this.password = await bcrypt.hash(this.password, 10);
});

const User = mongoose.model("User", userSchema);
module.exports = User;