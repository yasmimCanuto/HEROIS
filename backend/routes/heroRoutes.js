const router = require('express').Router();
const auth = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validate');
const { createHeroSchema, updateHeroSchema } = require('../schemas/heroSchemas');
const HeroController = require('../controllers/heroController');

router.use(auth);

router.get('/',           HeroController.index);
router.get('/metricas',   HeroController.metrics);
router.get('/:id',        HeroController.show);
router.post('/',          validate(createHeroSchema), HeroController.store);
router.put('/:id',        validate(updateHeroSchema), HeroController.update);
router.delete('/:id',     HeroController.destroy);

module.exports = router;