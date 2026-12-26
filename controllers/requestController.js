const { User, ExchangeRequest } = require("../models");

// =========================
// SHOW SEND REQUEST PAGE
// =========================
exports.showSendRequest = async (req, res) => {
    try {
        const receiverId = req.params.id;

        const receiver = await User.findByPk(receiverId);

        if (!receiver) {
            req.flash("error_msg", "User not found.");
            return res.redirect("/discover");
        }

        res.render("send-request", { receiver });

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to load request page.");
        res.redirect("/discover");
    }
};

// =========================
// SEND REQUEST
// =========================
exports.sendRequest = async (req, res) => {
    try {
        const senderId = req.session.user.id;
        const receiverId = req.params.id;
        const { message } = req.body;

        if (senderId == receiverId) {
            req.flash("error_msg", "You cannot send a request to yourself.");
            return res.redirect("/discover");
        }

        const receiver = await User.findByPk(receiverId);

        if (!receiver) {
            req.flash("error_msg", "User not found.");
            return res.redirect("/discover");
        }

        const existingRequest = await ExchangeRequest.findOne({
            where: {
                senderId,
                receiverId,
                status: "pending"
            }
        });

        if (existingRequest) {
            req.flash(
                "error_msg",
                "You already have a pending request to this user."
            );
            return res.redirect("/discover");
        }

        await ExchangeRequest.create({
            senderId,
            receiverId,
            message,
            status: "pending"
        });

        req.flash(
            "success_msg",
            "Skill exchange request sent successfully!"
        );

        res.redirect("/discover");

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to send request.");
        res.redirect("/discover");
    }
};

// =========================
// SHOW RECEIVED REQUESTS
// =========================
exports.showRequests = async (req, res) => {
    try {
        const receiverId = req.session.user.id;

        const requests = await ExchangeRequest.findAll({
            where: { receiverId },

            include: [
                {
                    model: User,
                    as: "sender",
                    attributes: ["id", "name", "email", "bio"]
                }
            ],

            order: [["createdAt", "DESC"]]
        });

        res.render("requests", { requests });

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to load requests.");
        res.redirect("/dashboard");
    }
};

// =========================
// SHOW SENT REQUESTS
// =========================
exports.showSentRequests = async (req, res) => {
    try {
        const senderId = req.session.user.id;

        const requests = await ExchangeRequest.findAll({
            where: { senderId },

            include: [
                {
                    model: User,
                    as: "receiver",
                    attributes: ["id", "name", "email", "bio"]
                }
            ],

            order: [["createdAt", "DESC"]]
        });

        res.render("sent-requests", { requests });

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to load sent requests.");
        res.redirect("/dashboard");
    }
};

// =========================
// ACCEPT REQUEST
// =========================
exports.acceptRequest = async (req, res) => {
    try {
        const requestId = req.params.id;
        const receiverId = req.session.user.id;

        const request = await ExchangeRequest.findOne({
            where: {
                id: requestId,
                receiverId
            }
        });

        if (!request) {
            req.flash("error_msg", "Request not found.");
            return res.redirect("/requests");
        }

        await request.update({
            status: "accepted"
        });

        req.flash("success_msg", "Request accepted!");

        res.redirect("/requests");

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to accept request.");
        res.redirect("/requests");
    }
};

// =========================
// REJECT REQUEST
// =========================
exports.rejectRequest = async (req, res) => {
    try {
        const requestId = req.params.id;
        const receiverId = req.session.user.id;

        const request = await ExchangeRequest.findOne({
            where: {
                id: requestId,
                receiverId
            }
        });

        if (!request) {
            req.flash("error_msg", "Request not found.");
            return res.redirect("/requests");
        }

        await request.update({
            status: "rejected"
        });

        req.flash("success_msg", "Request rejected.");

        res.redirect("/requests");

    } catch (error) {
        console.error(error);
        req.flash("error_msg", "Unable to reject request.");
        res.redirect("/requests");
    }
};