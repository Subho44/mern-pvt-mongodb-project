const mongoose = require("mongoose");

const connectdb = async(req,res)=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("mongodb connected");

    } catch(err){
        console.error(err);
    }
}
module.exports = connectdb;