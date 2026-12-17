//we use services folder inside src, src-->services
// we will use different services that may get changed like we use imagekit now but we can use aws in future so the code will be different
//so the services may change thats why we maintain seperate folder for this
//hence we are using related to storage we named it as storage.services.js

const Imagekit = require("@imagekit/nodejs")

const imagekit = new Imagekit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY // this private key will be available in ur imagekit account,  this is for establishing the connection btw server and our imagekit
    
})

async function uploadFile(buffer) { //function for uploading file in imagekit 
    
    const result = await imagekit.files.upload({// we will send the buffer to imagekit client, upload there and get the url
        file: buffer.toString("base64"),
        fileName : "image.jpg"
    })

    return result
}

module.exports = uploadFile
