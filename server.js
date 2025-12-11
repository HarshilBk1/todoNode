const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");

const userRoutes = require("./routes/userRoutes");
app.use("/", userRoutes);

app.listen(3000, () => console.log("Server started..!"));
