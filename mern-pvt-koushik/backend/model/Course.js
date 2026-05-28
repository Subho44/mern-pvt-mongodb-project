const mongoose = require("mongoose");

const courseschema = new mongoose.Schema({
    coursename:String,
    duration:String,
    fees:Number,
},

{timestamps:true}
);
module.exports = mongoose.model("course",courseschema);