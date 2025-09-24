const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const multer = require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.get('/', bookController.list);
router.get('/create', bookController.createForm);
router.post('/create', upload.single('coverImage'), bookController.create);
router.get('/edit/:id', bookController.editForm);
router.post('/edit/:id', upload.single('coverImage'), bookController.update);
router.get('/delete/:id', bookController.deleteForm);
router.post('/delete/:id', bookController.delete);

module.exports = router;
