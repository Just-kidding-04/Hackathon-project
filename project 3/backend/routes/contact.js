const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const CONTACTS_FILE = path.resolve(__dirname, '../data/contacts.json');

const getContacts = () => {
    try {
        return JSON.parse(fs.readFileSync(CONTACTS_FILE, 'utf8'));
    } catch (e) {
        return [];
    }
};

const saveContacts = (contacts) => {
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contacts, null, 2));
};

router.post('/submit', (req, res) => {
    const { name, email, contactType, message } = req.body;
    try {
        const contacts = getContacts();
        const newContact = {
            id: Date.now(),
            name,
            email,
            contactType, // 'support', 'service', 'general'
            message,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        contacts.push(newContact);
        saveContacts(contacts);

        res.status(201).json({ message: 'Request submitted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to submit request' });
    }
});

module.exports = router;
