const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "WS06 React Backend is running!"
  });
});

module.exports = router;