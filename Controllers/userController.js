const users = require('../Modals/userSchema')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt');

// register

exports.registerController = async (req, res) => {
    console.log("inside register function");
    const { employeeid, employeename, email, password, user } = req.body;
    // console.log(employeename, email, password, user);
    try {
        const existingUser = await users.findOne({ email })
        // console.log(existingUser);
        if (existingUser) {
            res.status(406).json('user already exist')
        } else {
            const salt = await bcrypt.genSalt(10); // generate salt
            const hashedPassword = await bcrypt.hash(password, salt);
            const newUser = new users({
                employeeid, employeename, email, password: hashedPassword, user
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    } catch (err) {
        res.status(401).json(err)
    }

}

//login

exports.loginController = async (req, res) => {
    console.log("inside login function");
    const { email, password } = req.body;
    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            const isMatch = await bcrypt.compare(password, existingUser.password);
            // console.log(existingUser,isMatch);
            if (existingUser && isMatch) {
                const token = jwt.sign({ userId: existingUser._id }, process.env.jwt_secret)
                res.status(200).json({ existingUser, token });
            } else {
                res.status(406).json("invalid email/password");
            }
        } else {
            res.status(406).json("invalid email/password");
        }

    } catch (err) {
        res.status(401).json(err)
    }
}

// getAllRegisterUser

exports.getAllRegisterUser = async (req, res) => {
    console.log("inside getAllRegisterUser function");
    try {
        const existingUser = await users.find();
        res.status(200).json(existingUser)
    } catch (err) {
        res.status(401).json(err)
    }
}

// deleteRegisterUser

exports.deleteRegisterUser = async (req, res) => {
    console.log("inside deleteRegisterUser function");
    try {
        const { id } = req.params;
        console.log(id);    
        const deleteUser = await users.findByIdAndDelete(id);
        res.status(200).json(deleteUser)
    } catch (err) {
        res.status(401).json(err)
    }
}