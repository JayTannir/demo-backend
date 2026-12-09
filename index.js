const app = require("express")();
const db = require("./db");

app.use("/api", require("./routes"));
global.db = db;

app.listen(3000, () => console.log("server started!!"));
