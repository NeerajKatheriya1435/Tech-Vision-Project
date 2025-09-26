const Message = require("../model/messageModel");
const { validationResult } = require("express-validator");
const nodemailer = require("nodemailer");

// @desc Get all messages
// @route GET /api/messages
const getMessages = async (req, res) => {
    try {
        const messages = await Message.find();
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: "Error fetching messages" });
    }
};

// @desc Create a new message and send email
// @route POST /api/messages
const createMessage = async (req, res) => {
    try {
        // Check validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, number, email, message } = req.body;

        // 1. Save message in DB
        const newMessage = new Message({ name, number, email, message });
        await newMessage.save();

        // 2. Send Email using Nodemailer
        const transporter = nodemailer.createTransport({
            service: "gmail", // ya smtp config use kar sakte ho
            auth: {
                user: process.env.EMAIL_USER, // apna gmail id
                pass: process.env.EMAIL_PASS  // app password (normal password nahi chalega)
            }
        });

        const mailOptions = {
            from: `"TechVision Contact" <${process.env.EMAIL_USER}>`,
            to: "neerajkatheriya1435@gmail.com", // jaha email receive karna hai
            subject: "New Contact Message",
            text: `You have a new message from: ${name} - (${number}) (${email}):\n\n${message}`
        };

        await transporter.sendMail(mailOptions);

        res.status(201).json({
            message: "Message saved and email sent successfully",
            data: newMessage
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error saving message or sending email" });
    }
};

module.exports = { getMessages, createMessage };
