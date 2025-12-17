const express = require('express');
const router = express.Router();
const travelController = require('../controllers/travelController');
const auth = require('../middleware/auth');
const requireRole = require('../middleware/role');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
	filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const ALLOWED_MIMES = [
	'image/jpeg',
	'image/png',
	'application/pdf',
	'application/msword',
	'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];

const upload = multer({
	storage,
	limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
	fileFilter: (req, file, cb) => {
		if (ALLOWED_MIMES.includes(file.mimetype)) cb(null, true);
		else cb(new Error('Invalid file type'), false);
	}
});

router.use(auth);

router.post('/', travelController.create);
router.get('/', travelController.list);
router.get('/:id', travelController.get);
router.put('/:id', travelController.update);
router.delete('/:id', travelController.remove);
router.post('/:id/approve', requireRole('admin'), travelController.approve);
router.post('/:id/attachments', upload.single('file'), travelController.uploadAttachment);
router.get('/:id/attachments', travelController.listAttachments);
router.delete('/:id/attachments/:attId', travelController.deleteAttachment);

module.exports = router;
