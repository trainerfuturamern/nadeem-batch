const jwt = require("jsonwebtoken");

exports.authUser = async (req, res, next) => {

    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token not found!"
            });
        }

        const decode = await jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.userId = decode.userId;
        req.userRole = decode.userRole;

        next();

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

}
exports.authorizeUser = (requiredRoles) => { // requiredRoles = ["admin", "seller"]

    return async (req, res, next) => {

        try {
            if (!requiredRoles.includes(req.userRole)) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden"
                });
            }
            next();
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

}