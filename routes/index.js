const router = require("express").Router();
const mongoose = require("mongoose");

router.get("/users", async (req, res) => {
    try {
        const usersModel = mongoose.model("users");

        const whereClause = {};

        if (req.query && req.query.name) {
            whereClause.name = {
                $regex: req.query.name
            };
        }

        const paginationClause = {
            limit: 5,
            skip: 0
        }

        if (req.query && req.query.page && req.query.limit) {
            paginationClause.limit = req.query.limit;
            paginationClause.skip = req.query.limit * (req.query.page - 1);
        }

        const users = await usersModel.find(whereClause, { name: 1, phone: 1, email: 1, id: 1, _id: 0 }, paginationClause);
        return res.status(200).send(users)
    } catch (err) {
        throw err;
    }
});

router.get("/users/:id", async (req, res) => {
    try {
        const usersModel = mongoose.model("users");
        const users = await usersModel.find({
            id: req.params.id
        }, { name: 1, phone: 1, email: 1, id: 1, _id: 0 });
        if (users && users.length > 0) {
            return res.status(200).send(users);
        } else {
            return res.status(404).send({ message: "User not found!!" });
        }
    } catch (err) {
        throw err;
    }

});

module.exports = router;