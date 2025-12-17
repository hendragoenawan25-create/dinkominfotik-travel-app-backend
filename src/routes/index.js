const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const travelRoutes = require('./travels');

router.use('/auth', authRoutes);
router.use('/travels', travelRoutes);

module.exports = router;
const express = require('express');
const router = express.Router();

const auth = require('./auth');
const travels = require('./travels');

router.use('/auth', auth);
router.use('/travels', travels);

module.exports = router;
