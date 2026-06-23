const router = require('express').Router();
const auth = require('../middlewares/authMiddleware');
const GuildController = require('../controllers/guildController');

router.get('/', auth, GuildController.index);

module.exports = router;