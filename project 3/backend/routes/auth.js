const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const USERS_FILE = path.resolve(__dirname, '../data/users.json');

const getUsers = () => {
    try {
        return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
    } catch (e) {
        return [];
    }
};

const saveUsers = (users) => {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
};

// Signup
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const users = getUsers();
        if (users.find(u => u.email === email)) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = {
            id: Date.now(),
            name,
            email,
            password: hashedPassword,
            joinedAt: new Date().toISOString()
        };

        users.push(newUser);
        saveUsers(users);

        const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET || 'nexatech_secret', { expiresIn: '7d' });
        res.status(201).json({ token, user: { id: newUser.id, name, email } });
    } catch (error) {
        res.status(500).json({ message: 'Signup failed' });
    }
});

// Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const users = getUsers();
        const user = users.find(u => u.email === email);
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'nexatech_secret', { expiresIn: '7d' });
        res.json({ token, user: { id: user.id, name: user.name, email } });
    } catch (error) {
        res.status(500).json({ message: 'Login failed' });
    }
});

module.exports = router;
