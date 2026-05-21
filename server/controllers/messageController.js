import Message from "../models/Message.js";

const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

export const submitMessage = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "Name, email and message are required" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address" });
    }

    const savedMessage = await Message.create({ name, email, message });

    res.status(201).json({
      success: true,
      message: "Message submitted successfully",
      data: savedMessage
    });
  } catch (error) {
    next(error);
  }
};

export const getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    next(error);
  }
};
