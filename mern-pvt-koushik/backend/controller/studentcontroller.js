const Student = require("../model/Student");

//add

exports.addstudent = async(req,res)=>{

    const {name,email,courseId} = req.body;
    const students = await Student.create({name,email,courseId});
    res.json(students);
    
}
//view
exports.allstudent = async(req,res)=>{

    const students = await Student.find().populate("courseId");
    res.json(students);
    
};

//aggregate join using $lookup
exports.stdarg = async (req,res)=> {
    try {
        const students = await Student.aggregate([
            {
                $lookup:{
                    from:"courses",
                    localField:"courseId",
                    foreignField:"_id",
                    as:"courseDetails",
                },
            },
            {
                $unwind:"$courseDetails",
            },
            {
                $project:{
                    name:1,
                    email:1,
                    createdAt:1,
                    coursename:"$courseDetails.coursename",
                    duration:"$courseDetails.duration",
                    fees:"$courseDetails.fees",

                },
            },
        ]);
        res.json(students);
    } catch(err){
        console.error(err);
    }
}