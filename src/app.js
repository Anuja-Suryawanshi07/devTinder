const express = require("express");
const connectDB = require("./config/database");
const User = require("./models/user");
const app = express();
const { validateSignUpData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("./middlewares/auth");
app.use(express.json());
app.use(cookieParser());

// 1. Signup / Create User
app.post("/signup", async (req, res) => {
  try {
    // validation of Data
    validateSignUpData(req);

    const { firstName, lastName, emailId, password } = req.body;
    // Encrypt the password
    const passwordHash = await bcrypt.hash(password, 10);
    console.log(passwordHash);

    // const ALLOWED_USER = [
    //     "firstName",
    //     "lastName",
    //     "emailId",
    //     "password",
    //     "age",
    //     "gender",
    //     "photoUrl",
    //     "about",
    //     "skills"
    // ];

    // const isUserAllowed = Object.keys(data).every((k) => ALLOWED_USER.includes(k));
    // if(!isUserAllowed) {
    //     throw new Error("User not allowed to add in DB")
    // };
    // if(data.skills.length > 10) {
    //     throw new Error("More than 10 skills not allowed.")
    // };
    // creating a new instance of user Model.
    const user = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });
    await user.save();
    res.send("User Added successfully");
  } catch (err) {
    res.status(400).send("Error saving the user: " + err.message);
  }
});

// 2. Login API
app.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("Invalid Credentials...");
    }

    const isPasswordValid = await user.validatePassword(password);

    if (isPasswordValid) {
      // Generate JWT Token
      const token = await user.getJWT();
      //console.log(token);
      // Add the Token to cookie and send the response back to the user
      res.cookie("token", token, {expires: new Date(Date.now() + 8 * 3600000),});
      res.send("Login Successful...");
    } else {
      throw new Error("Invalid Credentials....");
    }
  } catch (err) {
    res.status(400).send("ERROR : " + err.message);
  }
});

//3. GET Profile API

app.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send(user);
  } catch (err) {
    res.status(400).send("ERROR : " + err.message);
  }
});

app.post ("/sendConnectionRequest", userAuth, async(req, res) => {
    //sending the connection request
    //console.log(req.user.firstName + " " +"Sending the connection request");
    res.send(req.user.firstName + " " +"sent the connection request!");
});
// 2. GET users by EmailId (Using Query Params: /user?emailId=...)
app.get("/user", async (req, res) => {
  const userEmail = req.query.emailId;

  try {
    const users = await User.find({ emailId: userEmail });

    if (users.length === 0) {
      return res.status(404).send("User not found");
    }
    res.send(users);
  } catch (err) {
    res.status(400).send("Something went wrong");
  }
});

// 3. Feed API - GET all users
app.get("/feed", async (req, res) => {
  try {
    const users = await User.find({});
    res.send(users);
  } catch (err) {
    res.status(400).send("Something went wrong");
  }
});

// 4. GET single user by emailId using findOne (Using Query Params: /unique?emailId=...)
app.get("/unique", async (req, res) => {
  const userEmail = req.query.emailId;

  try {
    const user = await User.findOne({ emailId: userEmail });

    if (!user) {
      return res.status(404).send("User not found");
    }
    res.send(user);
  } catch (err) {
    res.status(400).send("Something went wrong");
  }
});

// 5. DELETE user
app.delete("/user", async (req, res) => {
  const userId = req.body.userId;
  try {
    await User.findByIdAndDelete(userId);
    res.send("User Deleted Successfully..");
  } catch (err) {
    res.status(400).send("Something went wrong");
  }
});

// 6. UPDATE user
app.patch("/user/:userId", async (req, res) => {
  const userId = req.params?.userId;
  const data = req.body;

  try {
    const ALLOWED_UPDATES = ["photoUrl", "about", "gender", "age", "skills"];

    const isUpdateAllowed = Object.keys(data).every((k) =>
      ALLOWED_UPDATES.includes(k),
    );
    if (!isUpdateAllowed) {
      throw new Error("Update not allowed..");
    }
    if (data?.skills.length > 10) {
      throw new Error("Skills can not be more than 10");
    }
    const user = await User.findByIdAndUpdate({ _id: userId }, data, {
      returnDocument: "after",
      runValidators: true,
    });
    console.log(user);

    if (!user) {
      return res.status(404).send("User not found");
    }

    res.send({ message: "User updated Successfully..", data: user });
  } catch (err) {
    res.status(400).send("Something went wrong: " + err.message);
  }
});

// Connect to DB and Start Server
connectDB()
  .then(() => {
    console.log("Database connection is established....");
    app.listen(7777, () => {
      console.log("Server is successfully listening on PORT 7777");
    });
  })
  .catch((err) => {
    console.error("Database can not connected ...");
  });
