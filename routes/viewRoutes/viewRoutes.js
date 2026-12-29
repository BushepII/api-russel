const express = require('express');
const router = express.Router();

const viewController = require('../../controllers/viewControllers/viewController');
const authMiddleware = require('../../middlewares/auth');

router.get('/', viewController.getHome);
router.get('/dashboard', authMiddleware.verifyPageToken, viewController.getDashboard);
router.post('/logout', viewController.logOut);
router.get('/dashboard/catways', authMiddleware.verifyPageToken, viewController.getCatways);
router.get('/dashboard/catways/:id', authMiddleware.verifyPageToken, viewController.getCatway);
router.get('/dashboard/reservations', authMiddleware.verifyPageToken, viewController.getReservations);
router.get('/dashboard/catways/:id/reservations/:idReservation', authMiddleware.verifyPageToken, viewController.getReservation);

module.exports = router;