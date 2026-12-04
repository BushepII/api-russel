const express = require('express');
const router = express.Router();

const viewController = require('../../controllers/viewControllers/viewController');
const authMiddleware = require('../../middlewares/auth');

router.get('/', viewController.getHome);
router.get('/dashboard', authMiddleware.verifyPageToken, viewController.getDashboard);
router.post('/logout', viewController.logOut);

module.exports = router;