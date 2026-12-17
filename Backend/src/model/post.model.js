const mongoose = require("mongoose")

const postSchema = new mongoose.Schema({
    image: String,
    caption : String
})

const postModel = mongoose.model("post", postSchema) // "post" refers to the name of the collection in database(mongodb compass)

module.exports = postModel
