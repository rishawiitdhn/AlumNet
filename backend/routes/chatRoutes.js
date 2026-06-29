const express = require("express");
const { getAllConversations, getMessages, sendMessage, getConversation } = require("../controllers/chatController");
const router = express.Router({mergeParams: true});

router.get("/chat/conversations/:userId", getAllConversations);
router.get("/chat/conversation/:student/:alumni", getConversation); // to get the particular conversation
router.get("/chat/messages/:conversationId", getMessages);
router.post("/chat/message", sendMessage)

module.exports = router;