require("dotenv").config(); //must be first line

const express = require("express");
const app = express();
const port = process.env.PORT || 8080;
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const session = require("express-session");
const flash = require("connect-flash");
const ExpressError = require("./ExpressError.js");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(
  session({ secret: "yaaron_secret", resave: false, saveUninitialized: false }),
);
app.use(flash());

main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
}

function asyncWrap(fn) {
  return function (req, res, next) {
    fn(req, res, next).catch((err) => next(err));
  };
}

//Index Route
app.get(
  "/chats",
  asyncWrap(async (req, res, next) => {
    let chats = await Chat.find();

    let messages = req.flash("success");
    res.render("index.ejs", { chats, messages });
  }),
);

//new Route
app.get("/chats/new", (req, res) => {
  res.render("new.ejs");
});

//Create Route
app.post("/chats", async (req, res, next) => {
  try {
    let { from, msg, to } = req.body;

    //Validation:-
    if (!from || !to || !msg) {
      return res.status(400).send("All fields are required.");
    }
    if (!from.trim() || !to.trim() || !msg.trim()) {
      return res.status(400).send("Fields cannot be blank spaces.");
    }
    if (from.length > 30 || to.length > 30) {
      return res.status(400).send("Name too long (max 30 characters).");
    }
    if (msg.length > 100) {
      return res.status(400).send("Message too long (max 100 characters).");
    }

    let newChat = new Chat({
      from: from.trim(),
      to: to.trim(),
      msg: msg.trim(),
      created_at: new Date(),
    });

    await newChat.save();
    console.log("chat was saved");
    req.flash("success", "Message sent!");
    res.redirect("/chats"); //runs AFTER save succeeds
  } catch (err) {
    console.log(err);
    next(err); //pass the error to the error handling middleware (instead of sending a response here), so that we can handle all errors in one place.
  }
});

// //show Route - Example
// app.get(
//   "/chats/:id",
//   asyncWrap(async (req, res, next) => {
//     let { id } = req.params;
//     let chat = await Chat.findById(id);
//     if (!chat) {
//       return next(new ExpressError("Chat not found!", 404)); //In ansyn functions, we have to use next() (explicitly) to pass the error to the error handling middleware. Throwing an error won't work here.
//     }
//     res.render("edit.ejs", { chat });
//   }),
// );

//Edit Route
app.get(
  "/chats/:id/edit",
  asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);

    if (!chat) {
      return next(new ExpressError("Chat not found!", 404));
    }

    res.render("edit.ejs", { chat });
  }),
);

//Update Route
app.put(
  "/chats/:id",
  asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let { msg: newMsg } = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(
      id,
      { msg: newMsg },
      { runValidators: true, new: true },
    );

    console.log(updatedChat);
    req.flash("success", "Chat updated!");
    res.redirect("/chats");
  }),
);

//Delete Route
app.delete(
  "/chats/:id",
  asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);

    console.log(deletedChat);
    req.flash("success", "Chat deleted.");
    res.redirect("/chats");
  }),
);

//Root Route
app.get("/", (_, res) => res.redirect("/chats"));

const handleValidationError = (err) => {
  console.log("This was a vaildation error. Please follow rules");
  console.log(err.message);
  return err;
};

app.use((err, req, res, next) => {
  console.log(err.name);
  if (err.name === "ValidationError") {
    err = handleValidationError(err);
  }
  next(err);
});

//Error handling middleware
app.use((err, req, res, next) => {
  let { status = 500, message = "Something went wrong!" } = err;
  res.status(status).send(message);
});

app.listen(port, () => {
  console.log(`server is Listening on port ${port}`);
});
