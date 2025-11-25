const express = require("express");
const app = express();
const db = require("./config/db");
const user = require("./useModal/userModal")
app.use(express.urlencoded())
app.use(express.json())
app.set("view engine", "ejs")
app.post("/insertData", async (req, res) => {
    const data = await user.create(req.body)
    res.send(data)
})
app.get("/", async (req, res) => {
    const user1 = await user.find({})
    res.render("home", { user1 })
})
app.get("/delete", async (req, res) => {
    const id = req.query.id
    await user.findByIdAndDelete(id);
    res.redirect("/")
})
app.get("/edit", async (req, res) => {
    // const id = req.query.id;
    await user.findById(req.query.id);
    res.render("Edit", { userdata })
})
app.post("/editData", async (req, res) => {
    await user.findByIdAndUpdate(req.body.id, req.body);
    res.redirect("/");
})
app.listen(4021, () => {
    console.log("server listen");
})