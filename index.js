const express = require("express");
const app = express();
const ejsMate = require("ejs-mate")
const path = require("path");

app.set("view engine", "ejs");
app.engine("ejs",ejsMate);
app.set("views",path.join(__dirname, "/views"));

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("page");
});

app.listen(8080, () => { 
    console.log("Listening at http://localhost:8080")
})