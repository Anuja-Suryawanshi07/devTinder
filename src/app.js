const express = require('express');
const connectDB = require("./config/database");
const User = require("./models/user");
const app = express();

app.use(express.json());

app.post("/signup", async (req, res) => {
    // creating a new instance of the User model

    const user = new User(req.body);
    // const user = new User({
    //     firstName: "Anuja",
    //     lastName: "Surya",
    //     emailId: "anuja@surya.com",
    //     password: "anuja123",
    // });

    try{
        await user.save();
        res.send("User Added sucessfully");
    } catch (err){
        res.status(400).send("Error saving the user:" + err.message);
    }
 });

    // GET user by EmailId
 app.get("/user", async(req, res) => {
    const userEmail = req.body.emailId;

    try{
        const users = await User.find({ emailId : userEmail });

        if( users.length === 0) {
            res.status(404).send("User not found");
        } else {
            res.send(users);
        }
    } catch(err){
        res.status(400).send("Something went wrong");
    }
 });

 // Feed API - GET all the users from the Database. 

 app.get("/feed", async(req, res) => {

    try{
        const users = await User.find({});
        res.send(users);
    }catch(err) {
        res.status(400).send("Something went wrong");
    }
 });
// GET user by emailId (findOne method)
app.get("/unique", async(req, res) => {
    const userEmail = req.body.emailId;

    try{
        const user = await User.findOne({ emailId : userEmail });

        if(!user) {
            res.status(404).send("User not found");
        } else {
            res.send(user);
        }
    }catch(err) {
        res.status(400).send("Something went wrong")
    }
});

connectDB()
    .then(() => {
        console.log("Database connection is established....");
    app.listen(7777, () => {
        console.log("Server is successfully listening on PORT 7777")
    });
})
    .catch((err) => {
        console.error("Database can not connected ... ");
    });