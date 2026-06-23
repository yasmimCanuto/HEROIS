const router = require('express').Router();
const auth = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { createMissionSchema, updateMissionStatusSchema } = require('../schemas/missionSchemas');
const MissionController = require('../controllers/missionController');

router.use(auth);

router.get('/hero/:heroiId',  MissionController.indexByHero);
router.post('/',              validate(createMissionSchema), MissionController.store);
router.put('/:id',            validate(updateMissionStatusSchema), MissionController.updateStatus);

module.exports = router;