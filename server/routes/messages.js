const { addMessage, getMessages } = require("../controllers/messageController");

// small change
const router = require("express").Router();

router.post("/addmsg/", addMessage);
router.post("/getmsg/", getMessages);

module.exports = router;
