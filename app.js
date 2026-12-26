require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");

const sequelize = require("./config/database");
const skillRoutes = require("./routes/skillRoutes");
const profileRoutes = require("./routes/profileRoutes");
const requestRoutes = require("./routes/requestRoutes");
const exchangeRoutes = require("./routes/exchangeRoutes");
// Import models
require("./models");

// Import routes
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const discoverRoutes = require("./routes/discoverRoutes");

const app = express();

const PORT = process.env.PORT || 3000;


// =========================
// MIDDLEWARE
// =========================

// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, "public")));


// =========================
// SESSION MIDDLEWARE
// =========================

app.use(
    session({
        secret: process.env.SESSION_SECRET || "skillsync_secret_key",
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 * 60 * 60 * 24
        }
    })
);


// =========================
// FLASH MESSAGES
// =========================

app.use(flash());


// =========================
// GLOBAL VARIABLES FOR EJS
// =========================

app.use((req, res, next) => {
    res.locals.success_msg = req.flash("success_msg");
    res.locals.error_msg = req.flash("error_msg");
    res.locals.currentUser = req.session.user || null;

    next();
});


// =========================
// EJS CONFIGURATION
// =========================

app.set("view engine", "ejs");

app.set(
    "views",
    path.join(__dirname, "views")
);


// =========================
// ROUTES
// =========================

// Home Route
app.get("/", (req, res) => {
    res.render("home");
});

// Authentication Routes
app.use("/auth", authRoutes);

// Dashboard Routes
app.use("/dashboard", dashboardRoutes);
app.use("/profile", profileRoutes);

app.use("/skills", skillRoutes);
app.use("/discover", discoverRoutes);
app.use("/requests", requestRoutes);
app.use("/exchange", exchangeRoutes);
// =========================
// DATABASE CONNECTION
// =========================

sequelize
    .sync({ alter: true })
    .then(() => {
        console.log("Database synced successfully!");
    })
    .catch((error) => {
        console.error("Database sync error:", error);
    });


// =========================
// START SERVER
// =========================

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});