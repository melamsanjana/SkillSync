const bcrypt = require("bcrypt");
const { User } = require("../models");

// Show Register Page
exports.showRegister = (req, res) => {
    res.render("auth/register");
};

// Register User
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({
            where: { email }
        });

        if (existingUser) {
            req.flash("error_msg", "User already exists with this email.");
            return res.redirect("/auth/register");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        await User.create({
            name,
            email,
            password: hashedPassword
        });

        req.flash("success_msg", "Registration successful! Please login.");
        res.redirect("/auth/login");

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Registration failed. Please try again.");
        res.redirect("/auth/register");
    }
};

// Show Login Page
exports.showLogin = (req, res) => {
    res.render("auth/login");
};

// Login User
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({
            where: { email }
        });

        if (!user) {
            req.flash("error_msg", "Invalid email or password.");
            return res.redirect("/auth/login");
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            req.flash("error_msg", "Invalid email or password.");
            return res.redirect("/auth/login");
        }

        // Create session
        req.session.user = {
            id: user.id,
            name: user.name,
            email: user.email
        };

        req.flash("success_msg", `Welcome back, ${user.name}!`);
        res.redirect("/dashboard");

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Login failed. Please try again.");
        res.redirect("/auth/login");
    }
};
// Logout User
exports.logout = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error(error);
            return res.redirect("/dashboard");
        }

        res.clearCookie("connect.sid");
        res.redirect("/auth/login");
    });
};