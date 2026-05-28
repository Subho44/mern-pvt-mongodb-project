const express = require("express");
const router = express.Router();
const sctrl = require("../controller/studentcontroller");
router.post('/',sctrl.addstudent);
router.get("/",sctrl.allstudent);
router.get("/aggregate",sctrl.stdarg);

module.exports = router;