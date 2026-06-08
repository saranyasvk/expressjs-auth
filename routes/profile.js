const router = require('express').Router();
const pool = require('../config/db');
const bcrypt = require('bcrypt');
const authenticateToken = require('../middleware/auth').authenticateToken;

router.use(authenticateToken);

router.get('/profile', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT email FROM users WHERE email = ?', [req.user.email]);
        res.status(200).json({ email: rows[0].email });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;