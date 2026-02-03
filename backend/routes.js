const express = require('express');
const router = express.Router();
const { getEmptyClassrooms, removeEmptyClassroom } = require('./controller');

router.get('/', getEmptyClassrooms);
router.delete('/', removeEmptyClassroom);

module.exports = router;