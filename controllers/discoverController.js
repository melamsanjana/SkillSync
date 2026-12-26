const { User, Skill, UserSkill } = require("../models");
const { Op } = require("sequelize");


// Show Discover Users Page
exports.showDiscover = async (req, res) => {
    try {
        const currentUserId = req.session.user.id;

        // Get current user's wanted skills
        const wantedSkills = await UserSkill.findAll({
            where: {
                userId: currentUserId,
                type: "wanted"
            },
            include: [
                {
                    model: Skill
                }
            ]
        });

        const wantedSkillIds = wantedSkills.map(
            userSkill => userSkill.skillId
        );

        let matchedUsers = [];

        // Find users who offer the skills current user wants
        if (wantedSkillIds.length > 0) {

            matchedUsers = await User.findAll({
                where: {
                    id: {
                        [Op.ne]: currentUserId
                    }
                },

                include: [
                    {
                        model: Skill,

                        where: {
                            id: {
                                [Op.in]: wantedSkillIds
                            }
                        },

                        through: {
                            where: {
                                type: "offered"
                            },
                            attributes: ["type"]
                        }
                    }
                ]
            });
        }

        res.render("discover", {
            matchedUsers,
            wantedSkills
        });

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to discover users.");
        res.redirect("/dashboard");
    }
};