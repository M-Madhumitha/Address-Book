const express = require("express")
const router = express.Router()
const modelfile = require("../model/model")

router.get("/", (req, res)=>{
    res.send("welcome")
})

router.post("/create", (req, res)=>{
    const modeldata = new modelfile(req.body)
    modeldata.save()
    res.json("data saved successfully")
})

router.get("/read", (req, res)=>{
    modelfile.find().then((output)=>{
        res.json(output)
    })
})

router.put("/edit/:id", async(req, res)=>{
    await modelfile.findByIdAndUpdate(req.params.id, req.body, {new : true})
    res.json("data updated successfully")
})

router.delete("/delete/:id", async(req, res)=>{
    await modelfile.findByIdAndDelete(req.params.id)
    res.json("data deleted successfully")
})


module.exports = router

