const express = require('express');

const app = express();

// //Request Handler
// // app.use("/", (req, res) => {
// //   res.send("Welcome to Dashboard..")

// // });
// //query parameters...
// app.get("/user", (req, res) => {
//     console.log(req.query);
//     res.send([{firstname: "Anuja", lastname: "Suryawanshi"}, {firstname: "Mohit", lastname: "Pandey"}])
// });

// // Dynamic routes
// // http://localhost:7777/user/707
// app.get("/user/:userId", (req, res) => {
//     console.log(req.params);
//     res.send({firstname: "Anuja", lastname: "Suryawanshi"})
// });

// //http://localhost:7777/user/707/aarush/champ
// app.get("/user/:userId/:name/:password",(req, res) => {
//     console.log(req.params)
//     res.send({firstname: "Aarush", lastname: "Surya"})
// })
// app.post("/user", (req, res) => {
//     //Saving Data in DB.
//     res.send("Data successfully saved in DB")
// });

// app.delete("/user",(req, res) => {
//     res.send("Data deleted successfully.")
// })


// app.use("/test", (req, res) => {
//     res.send("This is test page..")
// });

// app.use("/hello",(req, res) => {
//     res.send("Hello from Anuja...")
// });
// app.use((req,res) => {
//     res.send("Hello from the Server !!!");
// });

// Middleware
//Without next() Express can not move to next line automatically. Postman went into infinite loop here, 
//   because request does not get response. 
/*app.use("/user", (req, res) => {
    console.log("Handling the route user !");
    //res.send("Route Handler !")
}, (req, res) => {
    console.log("Handling the route user 2 !!!");
    res.send(" 2nd Response !!!")
});
*/

// with next()
/* app.use("/user", (req, res, next) => {
    console.log("Handling the route user !")
    //res.send("Response !")
    next();
}, (req, res) => {
    console.log("Handling the route handler 2 !")
    res.send("Response 2 !")
})
*
 * output: 
 *  Handling the route user !
    Handling the route handler 2 !
    On POSTMAN
    Response 2 !
 */

    // Now one more output base question.
 /*
    app.use("/user", (req, res, next) => {
    console.log("Handling the route user !")
    next(); // what will be the output?
    res.send("Response !")
}, (req, res) => {
    console.log("Handling the route handler 2 !")
    res.send("Response 2 !")
})
    output: 
 *  Handling the route user !
    Handling the route handler 2 !
    On POSTMAN
    Response 2 !

    Note: Here, when we move next() before res.send, then as per JS basics, 
    after next() V8 Engine move to execute the next() function and we get
    Response 2 ! on POSTMAN. And after that V8 trying to send a another response
     for the same request/url through res.send("Response !") and we get Error for this line on terminal.
    */

     // Lets play with 4 Route handler with next().

     app.use("/user", (req, res, next) => {
        console.log("Route Handler !")
        //res.send("Resopnse !")
        next()
     }, (req, res, next) => {
        console.log("Route Handler 2 !")
        //res.send("Resopnse 2 !")
        next()
    }, (req, res, next) => {
        console.log("Route Handler 3 !")
        //res.send("Response 3 !")
        next()
    }, (req, res, next) => {
        console.log("Route Handler 4 !")
        res.send("Response 4 !")
    })
    



app.listen(7777, () => {
    console.log("Server is successfully listening on PORT 7777")
});