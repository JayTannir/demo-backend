const mongoose = require("mongoose");

const connectionUrl = "mongodb://localhost:27017/mydb";

if (!global.db) {
    return mongoose.connect(connectionUrl).then(() => {
        console.log("DB Connected!!")
        mongoose.model("users", new mongoose.Schema({
            id: Number,
            name: String,
            username: String,
            email: String,
            address: {
                street: String,
                suite: String,
                city: String,
                zipcode: String,
                geo: {
                    lat: Number,
                    lng: Number
                }
            },
            phone: String,
            website: String,
            company: {
                name: String,
                catchPhrase: String,
                bs: String
            }
        }))
    });
}