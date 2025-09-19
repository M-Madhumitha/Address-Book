const mongoose = require("mongoose")
mongoose.connect("mongodb+srv://dbone:dbone@cluster0.m9rkkan.mongodb.net/madhudb", {}).then(()=>{
    console.log("db connected");
    
})

const objectype = new mongoose.Schema({
    personname : String,
    personnumber : Number,
    personaddress : String,
    personemail : String
})

module.exports = mongoose.model("collectionnames", objectype)