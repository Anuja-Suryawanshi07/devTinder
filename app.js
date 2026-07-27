const express = require('express');

const app = express();

//Request Handler
app.use("/", (req, res) => {
  res.send("Welcome to Dashboard..")

});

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