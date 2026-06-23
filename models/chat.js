const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
  from: {
    type: String,
    required: true,
    maxlength: 30,
  },
  to: {
    type: String,
    required: true,
    maxlength: 30,
  },
  msg: {
    type: String,
    required: true,
    maxlength: 100,
  },
  created_at: {
    type: Date,
    required: true,
  },
});

const Chat = mongoose.model("Chat", chatSchema);

module.exports = Chat;
