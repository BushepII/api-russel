const jwt = require('jsonwebtoken');

exports.verifyToken = (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        let token = req.cookies?.token;

        if (authorization) {
            const [scheme, bearerToken] = authorization.split(' ');

            if (scheme !== 'Bearer' || !bearerToken) {
                return res.status(401).json({
                    message: 'Invalid authorization format'
                });
            }

            token = bearerToken;
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        req.userId = decoded.userId;

        next();
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
}

exports.verifyPageToken = (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.redirect('/');
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256']
        });

        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.clearCookie('token');
        return res.redirect('/');
    }
}