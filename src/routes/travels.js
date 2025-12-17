const express = require('express');
const router = express.Router();
const travelController = require('../controllers/travelController');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/role');

router.use(auth);

router.post('/', travelController.create);
router.get('/', travelController.list);
router.get('/:id', travelController.get);
router.put('/:id', travelController.update);
router.delete('/:id', travelController.remove);
router.post('/:id/approve', requireRole('admin'), travelController.approve);

module.exports = router;
