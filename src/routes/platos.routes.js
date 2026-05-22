const { Router } = require('express');
const { obtenerMenu } = require('../controllers/platos.controller');
const router = Router();

router.get('/platos', obtenerMenu);

module.exports = router;
