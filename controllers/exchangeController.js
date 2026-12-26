const {
    User,
    ExchangeRequest,
    ExchangeTopic,
    ExchangeMaterial,
    ExchangeDoubt
} = require("../models");


// =========================================
// SHOW WORKSPACE
// =========================================

exports.showWorkspace = async (req, res) => {

    try {

        const userId = req.session.user.id;
        const requestId = req.params.id;

        const request = await ExchangeRequest.findByPk(requestId, {

            include: [

                {
                    model: User,
                    as: "sender",
                    attributes: ["id", "name", "email", "bio"]
                },

                {
                    model: User,
                    as: "receiver",
                    attributes: ["id", "name", "email", "bio"]
                },

                {
                    model: ExchangeTopic,
                    as: "topics",

                    include: [

                        {
                            model: ExchangeMaterial,
                            as: "materials"
                        },

                        {
                            model: ExchangeDoubt,
                            as: "doubts"
                        }

                    ]
                }

            ]

        });


        if (!request) {

            req.flash(
                "error_msg",
                "Exchange request not found."
            );

            return res.redirect("/requests");
        }


        // Only sender or receiver can access
        if (
            request.senderId !== userId &&
            request.receiverId !== userId
        ) {

            req.flash(
                "error_msg",
                "You are not allowed to access this workspace."
            );

            return res.redirect("/requests");
        }


        // Only accepted requests
        if (request.status !== "accepted") {

            req.flash(
                "error_msg",
                "This exchange request has not been accepted yet."
            );

            return res.redirect("/requests");
        }


        res.render("exchange-workspace", {

            request: request,

            topics: request.topics,

            currentUserId: userId,

            // Receiver = teacher
            teacherId: request.receiverId,

            // Sender = learner
            learnerId: request.senderId

        });


    } catch (error) {

        console.error("WORKSPACE ERROR:", error);

        req.flash(
            "error_msg",
            "Unable to load exchange workspace."
        );

        res.redirect("/requests");
    }
};



// =========================================
// TEACHER CREATES TOPIC
// =========================================

exports.addTopic = async (req, res) => {

    try {

        const userId = req.session.user.id;
        const requestId = req.params.id;

        const request =
            await ExchangeRequest.findByPk(requestId);


        if (!request) {

            req.flash(
                "error_msg",
                "Exchange request not found."
            );

            return res.redirect("/requests");
        }


        // Only teacher/receiver can create topic
        if (request.receiverId !== userId) {

            req.flash(
                "error_msg",
                "Only the teacher can create topics."
            );

            return res.redirect(`/exchange/${requestId}`);
        }


        if (request.status !== "accepted") {

            req.flash(
                "error_msg",
                "This exchange is not active."
            );

            return res.redirect(`/exchange/${requestId}`);
        }


        const { title, description } = req.body;


        if (!title || title.trim() === "") {

            req.flash(
                "error_msg",
                "Topic title is required."
            );

            return res.redirect(`/exchange/${requestId}`);
        }


        await ExchangeTopic.create({

            exchangeRequestId: requestId,

            title: title.trim(),

            description:
                description
                    ? description.trim()
                    : null

        });


        req.flash(
            "success_msg",
            "Teaching topic added successfully!"
        );

        res.redirect(`/exchange/${requestId}`);


    } catch (error) {

        console.error("ADD TOPIC ERROR:", error);

        req.flash(
            "error_msg",
            "Unable to add topic."
        );

        res.redirect(`/exchange/${req.params.id}`);
    }
};



// =========================================
// LEARNER COMPLETES TOPIC
// =========================================

exports.completeTopic = async (req, res) => {

    try {

        const userId = req.session.user.id;
        const topicId = req.params.id;


        const topic =
            await ExchangeTopic.findByPk(topicId);


        if (!topic) {

            req.flash(
                "error_msg",
                "Topic not found."
            );

            return res.redirect("/requests");
        }


        const request =
            await ExchangeRequest.findByPk(
                topic.exchangeRequestId
            );


        if (!request) {

            req.flash(
                "error_msg",
                "Exchange request not found."
            );

            return res.redirect("/requests");
        }


        // ONLY learner can complete
        if (request.senderId !== userId) {

            req.flash(
                "error_msg",
                "Only the learner can mark a topic as completed."
            );

            return res.redirect(`/exchange/${request.id}`);
        }


        // Toggle completion

        if (topic.completedBy === userId) {

            topic.completedBy = null;
            topic.completedAt = null;

            await topic.save();

            req.flash(
                "success_msg",
                "Topic marked as incomplete."
            );

        } else {

            topic.completedBy = userId;
            topic.completedAt = new Date();

            await topic.save();

            req.flash(
                "success_msg",
                "Topic marked as completed!"
            );
        }


        res.redirect(`/exchange/${request.id}`);


    } catch (error) {

        console.error("COMPLETE TOPIC ERROR:", error);

        req.flash(
            "error_msg",
            "Unable to update topic."
        );

        res.redirect("/requests");
    }
};



// =========================================
// TEACHER UPLOADS MATERIAL
// =========================================

exports.uploadMaterial = async (req, res) => {

    try {

        const userId = req.session.user.id;
        const topicId = req.params.id;


        const topic =
            await ExchangeTopic.findByPk(topicId);


        if (!topic) {

            req.flash(
                "error_msg",
                "Topic not found."
            );

            return res.redirect("/requests");
        }


        const request =
            await ExchangeRequest.findByPk(
                topic.exchangeRequestId
            );


        if (!request) {

            req.flash(
                "error_msg",
                "Exchange request not found."
            );

            return res.redirect("/requests");
        }


        // Only teacher can upload
        if (request.receiverId !== userId) {

            req.flash(
                "error_msg",
                "Only the teacher can upload materials."
            );

            return res.redirect(`/exchange/${request.id}`);
        }


        if (!req.file) {

            req.flash(
                "error_msg",
                "Please select a material file."
            );

            return res.redirect(`/exchange/${request.id}`);
        }


        await ExchangeMaterial.create({

            exchangeTopicId: topicId,

            fileName: req.file.originalname,

            filePath:
                `/uploads/materials/${req.file.filename}`,

            uploadedBy: userId

        });


        req.flash(
            "success_msg",
            "Learning material uploaded successfully!"
        );

        res.redirect(`/exchange/${request.id}`);


    } catch (error) {

        console.error("UPLOAD ERROR:", error);

        req.flash(
            "error_msg",
            error.message || "Unable to upload material."
        );

        res.redirect(
            `/exchange/${req.params.id}`
        );
    }
};



// =========================================
// LEARNER ASKS DOUBT
// =========================================

exports.askDoubt = async (req, res) => {

    try {

        const userId = req.session.user.id;
        const topicId = req.params.id;


        const topic =
            await ExchangeTopic.findByPk(topicId);


        if (!topic) {

            req.flash(
                "error_msg",
                "Topic not found."
            );

            return res.redirect("/requests");
        }


        const request =
            await ExchangeRequest.findByPk(
                topic.exchangeRequestId
            );


        if (!request) {

            req.flash(
                "error_msg",
                "Exchange request not found."
            );

            return res.redirect("/requests");
        }


        // Only learner asks doubts
        if (request.senderId !== userId) {

            req.flash(
                "error_msg",
                "Only the learner can ask doubts."
            );

            return res.redirect(`/exchange/${request.id}`);
        }


        const { question } = req.body;


        if (!question || question.trim() === "") {

            req.flash(
                "error_msg",
                "Please enter your doubt."
            );

            return res.redirect(`/exchange/${request.id}`);
        }


        await ExchangeDoubt.create({

            exchangeTopicId: topicId,

            askedBy: userId,

            question: question.trim()

        });


        req.flash(
            "success_msg",
            "Your doubt has been sent to the teacher!"
        );

        res.redirect(`/exchange/${request.id}`);


    } catch (error) {

        console.error("DOUBT ERROR:", error);

        req.flash(
            "error_msg",
            "Unable to submit doubt."
        );

        res.redirect("/requests");
    }
};



// =========================================
// TEACHER REPLIES TO DOUBT
// =========================================

exports.replyDoubt = async (req, res) => {

    try {

        const userId = req.session.user.id;
        const doubtId = req.params.id;


        const doubt =
            await ExchangeDoubt.findByPk(doubtId);


        if (!doubt) {

            req.flash(
                "error_msg",
                "Doubt not found."
            );

            return res.redirect("/requests");
        }


        const topic =
            await ExchangeTopic.findByPk(
                doubt.exchangeTopicId
            );


        const request =
            await ExchangeRequest.findByPk(
                topic.exchangeRequestId
            );


        // Only teacher can reply
        if (request.receiverId !== userId) {

            req.flash(
                "error_msg",
                "Only the teacher can reply to doubts."
            );

            return res.redirect(`/exchange/${request.id}`);
        }


        const { reply } = req.body;


        if (!reply || reply.trim() === "") {

            req.flash(
                "error_msg",
                "Please enter a reply."
            );

            return res.redirect(`/exchange/${request.id}`);
        }


        doubt.reply = reply.trim();

        doubt.repliedBy = userId;

        doubt.repliedAt = new Date();

        await doubt.save();


        req.flash(
            "success_msg",
            "Reply sent successfully!"
        );

        res.redirect(`/exchange/${request.id}`);


    } catch (error) {

        console.error("REPLY ERROR:", error);

        req.flash(
            "error_msg",
            "Unable to reply to doubt."
        );

        res.redirect("/requests");
    }
};