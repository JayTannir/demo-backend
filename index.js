const app = require("express")();
const db = require("./db");

app.use("/api", require("./routes"));
global.db = db;

app.listen(4000, () => console.log("server started!!"));
