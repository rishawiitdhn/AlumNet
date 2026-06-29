const mongoose = require("mongoose");
const Conversation = require("../models/conversationModel");
const Message = require("../models/messageModel");

module.exports.getAllConversations = async (req, res) => {
    try{
        const {userId} = req.params;
        const conversations = await Conversation.find({participants: userId}).populate("participants");
        res.json(conversations);

    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error fetching all conversation: ", err);
    }
}

module.exports.getConversation = async (req, res) => {
    try{
        const {student, alumni} = req.params;
        const conversation = await Conversation.findOne({participants: {
            $all: [student, alumni]
        }});
        res.json(conversation);

    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error fetching conversation: ", err);
    }
}

module.exports.getMessages = async (req, res) => {
    try{
        const {conversationId} = req.params;
        const messages = await Message.find({conversationId}).sort({createdAt: 1});
        res.json(messages);
    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error fetching conversations: ", err);
    }
}
module.exports.sendMessage = async (req, res) => {
    try{
        const {conversationId, userId, text} = req.body;
        const newMessage = new Message({
            conversationId,
            sender: userId,
            text,
        })
        const result = await newMessage.save();
        res.send(result);
    }catch(err){
        res.status(500).json({ message: "server error" });
        console.log("Error creating conversation: ", err);
    }
}
