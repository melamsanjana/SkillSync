const { User, Skill, UserSkill } = require("../models");


// Show Profile
exports.showProfile = async (req, res) => {
    try {
        const userId = req.session.user.id;

        const user = await User.findByPk(userId, {
            include: [
                {
                    model: Skill,
                    through: {
                        attributes: ["type"]
                    }
                }
            ]
        });

        res.render("profile", {
            user
        });

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to load profile.");
        res.redirect("/dashboard");
    }
};


// Update Profile
exports.updateProfile = async (req, res) => {
    try {
        const userId = req.session.user.id;

        const { name, bio } = req.body;

        const user = await User.findByPk(userId);

        if (!user) {
            req.flash("error_msg", "User not found.");
            return res.redirect("/dashboard");
        }

        await user.update({
            name,
            bio
        });

        // Update session name
        req.session.user.name = name;

        req.flash("success_msg", "Profile updated successfully!");
        res.redirect("/profile");

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to update profile.");
        res.redirect("/profile");
    }
};