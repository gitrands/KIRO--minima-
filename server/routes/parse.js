const express = require('express');
const router = express.Router();
const parser = require('../ai/parser');

router.post('/', (req, res) => {
  try {
    const { text } = req.body;
    const result = parser.parseTask(text || '');
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;