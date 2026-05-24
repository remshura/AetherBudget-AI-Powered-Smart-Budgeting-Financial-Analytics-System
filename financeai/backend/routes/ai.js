const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getInsights, parseReceipt } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

const upload = multer({
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

router.use(protect);

router.get('/insights', getInsights);
router.post('/receipt', upload.single('receipt'), parseReceipt);

module.exports = router;
