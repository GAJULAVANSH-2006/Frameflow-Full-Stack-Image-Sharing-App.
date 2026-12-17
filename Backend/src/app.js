const express = require("express");
const cors = require("cors");
const multer = require("multer")//middleware for form-data format(file)
const uploadFile = require("./services/storage.services")
const postModel = require("./model/post.model")

const app = express()
app.use(cors())
app.use(express.json())//for raw format to be undaerstandable by express

const upload = multer({ storage: multer.memoryStorage() })


app.post("/create-post", upload.single("img1"),async (req, res) => {//img1 is key of the file in postman
    // console.log(req.body);
    // console.log(req.file);// req.file will have data abt image like name,buffer,size etc

    const result = await uploadFile(req.file.buffer)

    const post = await postModel.create({
        image: result.url,
        caption:req.body.caption
    })
    // console.log(result);
    
    res.status(201).json({
        message:"Post created sucessfully",
        post :post
    })

})

app.get("/posts", async (req, res) => {
    const posts = await postModel.find()
    
    res.status(200).json({
        message: "Posts fetched successfully",
        posts : posts
    })
})

module.exports = app;