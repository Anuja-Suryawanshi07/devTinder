const express = require('express');

const app = express();

//Request Handler
// app.use("/", (req, res) => {
//   res.send("Welcome to Dashboard..")

// });
//query parameters...
app.get("/user", (req, res) => {
    console.log(req.query);
    res.send([{firstname: "Anuja", lastname: "Suryawanshi"}, {firstname: "Mohit", lastname: "Pandey"}])
});

// Dynamic routes
// http://localhost:7777/user/707
app.get("/user/:userId", (req, res) => {
    console.log(req.params);
    res.send({firstname: "Anuja", lastname: "Suryawanshi"})
});

//http://localhost:7777/user/707/aarush/champ
app.get("/user/:userId/:name/:password",(req, res) => {
    console.log(req.params)
    res.send({firstname: "Aarush", lastname: "Surya"})
})
app.post("/user", (req, res) => {
    //Saving Data in DB.
    res.send("Data successfully saved in DB")
});

app.delete("/user",(req, res) => {
    res.send("Data deleted successfully.")
})

app.use("/test", (req, res) => {
    res.send("This is test page..")
});

app.use("/hello",(req, res) => {
    res.send("Hello from Anuja...")
});
app.use((req,res) => {
    res.send("Hello from the Server !!!");
});


app.listen(7777, () => {
    console.log("Server is successfully listening on PORT 7777")
});