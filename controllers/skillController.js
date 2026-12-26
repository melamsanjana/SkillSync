const { User, Skill, UserSkill } = require("../models");

// Show Skills Page
exports.showSkills = async (req, res) => {
    try {
        const userId = req.session.user.id;

        const userSkills = await UserSkill.findAll({
            where: { userId },
            include: [
                {
                    model: Skill
                }
            ]
        });

        res.render("skills", {
            userSkills
        });

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to load skills.");
        res.redirect("/dashboard");
    }
};


// Add Skill
exports.addSkill = async (req, res) => {
    try {
        const userId = req.session.user.id;
        const { skillName, type } = req.body;

        // Find existing skill or create it
        const [skill] = await Skill.findOrCreate({
            where: {
                name: skillName.trim()
            }
        });

        // Check if user already added this skill with same type
        const existingUserSkill = await UserSkill.findOne({
            where: {
                userId,
                skillId: skill.id,
                type
            }
        });

        if (existingUserSkill) {
            req.flash("error_msg", "You already added this skill.");
            return res.redirect("/skills");
        }

        // Create user skill relationship
        await UserSkill.create({
            userId,
            skillId: skill.id,
            type
        });

        req.flash("success_msg", "Skill added successfully!");
        res.redirect("/skills");

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to add skill.");
        res.redirect("/skills");
    }
};


// Delete Skill
exports.deleteSkill = async (req, res) => {
    try {
        const userId = req.session.user.id;
        const userSkillId = req.params.id;

        const userSkill = await UserSkill.findOne({
            where: {
                id: userSkillId,
                userId
            }
        });

        if (!userSkill) {
            req.flash("error_msg", "Skill not found.");
            return res.redirect("/skills");
        }

        await userSkill.destroy();

        req.flash("success_msg", "Skill deleted successfully!");
        res.redirect("/skills");

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to delete skill.");
        res.redirect("/skills");
    }
};