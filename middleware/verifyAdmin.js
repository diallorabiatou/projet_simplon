const jwt = require('jsonwebtoken');

module.exports = function verifyAdmin(req, res, next) {
    // Récupérer le token dans l'en-tête Authorization
    const authHeader = req.headers['authorization']; // ou req.get('Authorization')
    const token = authHeader && authHeader.split(' ')[1]; // format: Bearer token

    if (!token) {
        return res.status(401).json({ message: 'Accès refusé. Aucun token fourni.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Vérifier si l'utilisateur est admin
        /*if (decoded.role !== 'admin') {
            return res.status(403).json({ message: 'Accès réservé aux administrateurs.' });
        }*/

        req.admin = decoded; // stocker les infos admin
        next(); // passer au middleware suivant
    } catch (err) {
        res.status(400).json({ message: 'Token invalide.' });
    }
};