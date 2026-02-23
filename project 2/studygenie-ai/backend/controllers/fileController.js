const fs = require('fs');
const path = require('path');
const { extractText } = require('../utils/rag');

const DATA_DIR = path.resolve(__dirname, '../data');
const FILES_DATA = path.join(DATA_DIR, 'files.json');
const UPLOADS_DIR = path.resolve(__dirname, '../uploads');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

if (!fs.existsSync(FILES_DATA)) {
    fs.writeFileSync(FILES_DATA, JSON.stringify([]));
}

const getFiles = () => {
    try {
        return JSON.parse(fs.readFileSync(FILES_DATA, 'utf8'));
    } catch (e) {
        return [];
    }
};
const saveFiles = (files) => fs.writeFileSync(FILES_DATA, JSON.stringify(files, null, 2));

exports.uploadFile = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

        const files = getFiles();
        const newFile = {
            id: Date.now(),
            userId: req.user.id,
            name: req.file.originalname,
            path: req.file.path,
            size: `${(req.file.size / (1024 * 1024)).toFixed(2)} MB`,
            date: new Date().toLocaleDateString(),
            status: 'ready'
        };

        files.push(newFile);
        saveFiles(files);

        res.status(201).json(newFile);
    } catch (error) {
        res.status(500).json({ message: 'Upload failed' });
    }
};

exports.getUserFiles = (req, res) => {
    const files = getFiles().filter(f => f.userId === req.user.id);
    res.json(files);
};

exports.deleteFile = (req, res) => {
    const { id } = req.params;
    let files = getFiles();
    const file = files.find(f => f.id == id && f.userId === req.user.id);

    if (!file) return res.status(404).json({ message: 'File not found' });

    // Delete physical file
    if (fs.existsSync(file.path)) fs.unlinkSync(file.path);

    files = files.filter(f => f.id != id);
    saveFiles(files);
    res.json({ message: 'File deleted' });
};
