const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public")); // static folder

/* MongoDB Connection */

mongoose.connect("mongodb://127.0.0.1:27017/weatherDB")
.then(()=>{
    console.log("MongoDB Connected");
})
.catch(err=>{
    console.log(err);
});

/* Schema */

const searchSchema = new mongoose.Schema({
    city:String,
    date:String
});

const Search = mongoose.model("Search",searchSchema);


/* POST API */

app.post("/search",async(req,res)=>{

    const city = req.body.city;

    const newSearch = new Search({
        city:city,
        date:new Date().toLocaleString()
    });

    await newSearch.save();

    res.json({message:"Search saved"});
});


/* GET API */

app.get("/history",async(req,res)=>{

    const history = await Search.find().sort({_id:-1});

    res.json(history);

});


/* Server */

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});