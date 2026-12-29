const mongoose = require('mongoose');
const catwayService = require('../../services/catwayService');
const reservationService = require('../../services/reservationService');

exports.getHome = (req, res) => {
    res.render('index', {
        title: 'Russell application'
    });
}

exports.getDashboard = (req, res) => {
    res.set('Cache-Control', 'no-store');
    
    res.render('dashboard', {
        title: 'Tableau de bord',
    });
}

exports.logOut = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
    });

    return res.status(200).json({
        message: 'Logged out successfully'
    });
}

exports.getCatways = async (req, res) => {
    try {
        const catways = await catwayService.getAllCatways();

        return res.render('catways', {
            title: 'Liste des catways',
            catways
        });
    } catch (error) {
        console.error(error);

        return res.status(500).send('Internal server error');
    }
}

exports.getCatway = async (req,res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).send('Invalid catway ID');
        }

        const catway = await catwayService.getCatway(id);

        if (!catway) {
            return res.status(400).send('Catway not found');
        }

        return res.render('catways', {
            title: 'Détails du catway',
            catways: [catway]
        });
    } catch (error) {
        console.error(error);

        return res.status(500).send('Internal server error');
    }
}

exports.getReservations = async (req, res) => {
    try {
        const reservations = await reservationService.getReservations();

        return res.render('reservations', {
            title: 'Liste des reservations',
            reservations
        });
    } catch (error) {
        console.error(error);

        return res.status(500).send('Internal server error');
    }
}

exports.getReservation = async (req, res) => {
    try {
        const { id, idReservation } = req.params;

        if (!mongoose.isObjectIdOrHexString(id) || !mongoose.isObjectIdOrHexString(idReservation)) {
            return res.status(400).send('Invalid ID');
        }

        const reservation = await reservationService.getReservation(id, idReservation);

        if (!reservation) {
            return res.status(404).send('Reservation not found');
        }


        return res.render('reservations', {
            title: 'Réservation demandée',
            reservations: [reservation]
        });
    } catch (error) {
        console.error(error);

        return res.status(500).send('Internal server error');
    }
}