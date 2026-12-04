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