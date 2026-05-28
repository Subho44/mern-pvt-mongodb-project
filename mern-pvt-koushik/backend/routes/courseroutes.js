const express = require("express");
const router = express.Router();
const cctrl = require("../controller/coursecontroller");
router.post('/',cctrl.addcourse);
router.get("/",cctrl.viewcourse);

module.exports = router;