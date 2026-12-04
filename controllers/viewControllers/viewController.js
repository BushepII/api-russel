const catwayService = require('../../services/catwayService');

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