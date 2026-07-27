const express = require("express");

const router = express.Router();

// @route   POST /api/login
router.post("/login", async (req, res, next) => {
    if (!user){
        res.status(400).json({message:"user cant be found"})
    };
});

module.exports = router;
