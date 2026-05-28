const Course = require("../model/Course");

//add course
exports.addcourse = async (req,res)=>{
    try {
        const {coursename,duration,fees} = req.body;
        const course = await Course.create({
            coursename,
            duration,
            fees,
        });
        res.status(201).json(course);
    } catch(err) {
        console.error(err);
    }
}

//view
exports.viewcourse = async (req,res)=>{
    try {
        
        const course = await Course.find();
        res.status(201).json(course);
    } catch(err) {
        console.error(err);
    }
}