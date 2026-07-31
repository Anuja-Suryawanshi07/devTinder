const adminAuth = (req, res, next) => {
    console.log("Admin auth is getting checked !");

    const token = "xyz";
    const isAdminAuthorized = token === "xyz";

    if(!isAdminAuthorized) {
        res.status(401).send("Unauthorized Request...")
    } else {
        next();
    }
};

const userAuth = (req, res, next) => {
    console.log("User Auth is getting Checked...");

    const token = "Abc"
    const isUserAuthorized = token === "Abc";

    if(!isUserAuthorized) {
        res.status(401).send("Unauthorized User...");
    } else {
        next()
    }
};

module.exports = {
    adminAuth,
    userAuth,
};