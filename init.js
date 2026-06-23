require("dotenv").config(); //must be first line
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
}

const allChats = [
  {
    from: "rohan",
    to: "ishan",
    msg: "bro send me the exam sheets asap!",
    created_at: new Date(),
  },
  {
    from: "priya",
    to: "sneha",
    msg: "did you watch the new season yet??",
    created_at: new Date(),
  },
  {
    from: "arjun",
    to: "dev_team",
    msg: "who pushed to main without testing 😤",
    created_at: new Date(),
  },
  {
    from: "meera",
    to: "rohan",
    msg: "your dog escaped the yard again",
    created_at: new Date(),
  },
  {
    from: "kabir",
    to: "aisha",
    msg: "deadline is TOMORROW. we are so cooked 💀",
    created_at: new Date(),
  },
  {
    from: "aisha",
    to: "kabir",
    msg: "relax, I finished my part 2 days ago 😎",
    created_at: new Date(),
  },
  {
    from: "ishan",
    to: "rohan",
    msg: "check your downloads folder bro 🤦",
    created_at: new Date(),
  },
  {
    from: "sara",
    to: "priya",
    msg: "did you watch the new season?",
    created_at: new Date(),
  },
  {
    from: "dev_team",
    to: "arjun",
    msg: "it was the config. also it was YOU who pushed 👀",
    created_at: new Date(),
  },
  {
    from: "rohan",
    to: "meera",
    msg: "on my way, don't let him eat the plants!",
    created_at: new Date(),
  },
  {
    from: "Tony Stark",
    to: "Peter Parker",
    msg: "I Love You 3000",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats)
  .then(() => {
    console.log("Seeded successfully");
    mongoose.connection.close(); //connection ended
  })
  .catch(console.log);
