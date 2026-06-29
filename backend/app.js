const express = require("express");
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const mainRouter = require("./routes/mainRouter");
// const adminData = require("./init");
// const User = require("./models/userModel");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
dotenv.config();

let dbURL = process.env.MONGODB_URL;
main()
  .then(() => {
    console.log("Connected to mongoDB");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(dbURL);
}

// User.insertMany(adminData.alumniData);
app.use(cors({ origin: "*" }));

app.use('/', mainRouter);

app.listen(3000, () => {
  console.log('app is listening to the port');
})