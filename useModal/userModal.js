const mongoose = require("mongoose");
const userModal = mongoose.Schema({
    title: {
        type: String
    },
    author: {
        type: String
    },
    price: {
        type: String
    }
})

const user = mongoose.model("dimpal123", userModal)
module.exports = user