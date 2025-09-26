const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const { getMessages, createMessage } = require("../controller/messageController");

// GET all messages
router.get("/get-message", getMessages);

// POST new message
router.post("/create-message", [
    body("name")
        .isLength({ min: 3 })
        .withMessage("Name must be at least 3 characters long"),
    body("number")
        .isLength({ min: 3 })
        .withMessage("Number must be 10 characters long"),
    body("email").isEmail().withMessage("Invalid email address"),
    body("message")
        .isLength({ min: 5 })
        .withMessage("Message must be at least 5 characters long"),
], createMessage);

module.exports = router;
