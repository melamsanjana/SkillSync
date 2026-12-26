const User = require("./User");
const Skill = require("./Skill");
const UserSkill = require("./UserSkill");
const ExchangeRequest = require("./ExchangeRequest");
const ExchangeTopic = require("./ExchangeTopic");
const ExchangeMaterial = require("./ExchangeMaterial");
const ExchangeDoubt = require("./ExchangeDoubt");


// =========================================
// USER ↔ SKILL
// =========================================

User.belongsToMany(Skill, {
    through: UserSkill,
    foreignKey: "userId",
    otherKey: "skillId"
});

Skill.belongsToMany(User, {
    through: UserSkill,
    foreignKey: "skillId",
    otherKey: "userId"
});


// =========================================
// USER SKILL ASSOCIATIONS
// =========================================

User.hasMany(UserSkill, {
    foreignKey: "userId"
});

UserSkill.belongsTo(User, {
    foreignKey: "userId"
});

Skill.hasMany(UserSkill, {
    foreignKey: "skillId"
});

UserSkill.belongsTo(Skill, {
    foreignKey: "skillId"
});


// =========================================
// EXCHANGE REQUEST ASSOCIATIONS
// =========================================

User.hasMany(ExchangeRequest, {
    foreignKey: "senderId",
    as: "sentRequests"
});

ExchangeRequest.belongsTo(User, {
    foreignKey: "senderId",
    as: "sender"
});


User.hasMany(ExchangeRequest, {
    foreignKey: "receiverId",
    as: "receivedRequests"
});

ExchangeRequest.belongsTo(User, {
    foreignKey: "receiverId",
    as: "receiver"
});


// =========================================
// EXCHANGE TOPIC
// =========================================

ExchangeRequest.hasMany(ExchangeTopic, {
    foreignKey: "exchangeRequestId",
    as: "topics"
});

ExchangeTopic.belongsTo(ExchangeRequest, {
    foreignKey: "exchangeRequestId",
    as: "exchangeRequest"
});


// =========================================
// EXCHANGE MATERIAL
// =========================================

ExchangeTopic.hasMany(ExchangeMaterial, {
    foreignKey: "exchangeTopicId",
    as: "materials"
});

ExchangeMaterial.belongsTo(ExchangeTopic, {
    foreignKey: "exchangeTopicId",
    as: "topic"
});


// =========================================
// EXCHANGE DOUBT
// =========================================

ExchangeTopic.hasMany(ExchangeDoubt, {
    foreignKey: "exchangeTopicId",
    as: "doubts"
});

ExchangeDoubt.belongsTo(ExchangeTopic, {
    foreignKey: "exchangeTopicId",
    as: "topic"
});


// =========================================
// EXPORT
// =========================================

module.exports = {
    User,
    Skill,
    UserSkill,
    ExchangeRequest,
    ExchangeTopic,
    ExchangeMaterial,
    ExchangeDoubt
};