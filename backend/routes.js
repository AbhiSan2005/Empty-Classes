const express = require('express');
const router = express.Router();
const { getEmptyClassrooms } = require('./controller');

router.get('/', getEmptyClassrooms);

module.exports = router;