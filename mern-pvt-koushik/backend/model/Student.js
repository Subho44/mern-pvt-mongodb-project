const mongoose = require("mongoose");

const studentschema = new mongoose.Schema({
    name:String,
    email:String,
    courseId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"Course",
      required:true,
    },
    course:String,
});
module.exports = mongoose.model("student",studentschema);