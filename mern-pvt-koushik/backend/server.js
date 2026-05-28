const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectdb = require("./config/db");
const studentsroutes = require("./routes/studentroutes");
const courseroutes = require("./routes/courseroutes");
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
connectdb();
app.use("/api/student",studentsroutes);
app.use("/api/courses",courseroutes);
app.get("/",(req,res)=>{
    res.send("api is running");
});
const port = process.env.PORT||5500;
app.listen(port,()=>{
    console.log("server is running port 5500");
});