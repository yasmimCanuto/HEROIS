const router = require('express').Router();
const auth = require('../middlewares/authMiddleware');
const ProfileController = require('../controllers/profileController');

router.use(auth);

router.get('/',     ProfileController.show);
router.put('/',     ProfileController.update);
router.put('/senha', ProfileController.updatePassword);

module.exports = router;