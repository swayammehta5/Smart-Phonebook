const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const CONTACTS_FILE_PATH = path.resolve(__dirname, '../data/contacts.json');

// Helper to read contacts from JSON file
const readContactsFromFile = () => {
    try {
        if (!fs.existsSync(CONTACTS_FILE_PATH)) {
            // Create directories if they do not exist
            const dir = path.dirname(CONTACTS_FILE_PATH);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(CONTACTS_FILE_PATH, JSON.stringify([]));
            return [];
        }
        const data = fs.readFileSync(CONTACTS_FILE_PATH, 'utf8');
        return JSON.parse(data || '[]');
    } catch (err) {
        console.error('Error reading contacts file:', err);
        return [];
    }
};

// Helper to write contacts to JSON file
const writeContactsToFile = (contacts) => {
    try {
        fs.writeFileSync(CONTACTS_FILE_PATH, JSON.stringify(contacts, null, 2));
        return true;
    } catch (err) {
        console.error('Error writing to contacts file:', err);
        return false;
    }
};

// Helper to run compiled C++ engine
const runCppEngine = (command, query, contactsList) => {
    return new Promise((resolve, reject) => {
        // Resolve absolute path to the compiled C++ executable
        // The project root is two directories up from controllers (controllers/ -> routes/ -> backend/)
        // Actually, dsa/ is in the root directory next to backend/.
        // So from backend/controllers/, dsa/ is at ../../dsa/
        const executableName = process.platform === 'win32' ? 'phonebook_engine.exe' : 'phonebook_engine';
        const executablePath = path.resolve(__dirname, '../../dsa', executableName);

        if (!fs.existsSync(executablePath)) {
            return reject(new Error(`C++ executable not found at ${executablePath}. Please compile the C++ engine first.`));
        }

        const child = spawn(executablePath);

        let stdoutData = '';
        let stderrData = '';

        child.stdout.on('data', (data) => {
            stdoutData += data.toString();
        });

        child.stderr.on('data', (data) => {
            stderrData += data.toString();
        });

        child.on('error', (err) => {
            reject(new Error(`Failed to start C++ process: ${err.message}`));
        });

        child.on('close', (code) => {
            if (code !== 0) {
                return reject(new Error(`C++ process exited with code ${code}. Stderr: ${stderrData}`));
            }
            try {
                // Parse alternating output
                const lines = stdoutData.split('\n').map(line => line.trim()).filter(line => line.length > 0);
                if (lines.length === 0) {
                    return resolve([]);
                }
                const count = parseInt(lines[0], 10);
                const parsedContacts = [];
                for (let i = 0; i < count; i++) {
                    const name = lines[1 + i * 2] || '';
                    const phone = lines[2 + i * 2] || '';
                    
                    // Recover full details from initial list by matching (since C++ might strip IDs)
                    // If we just want name and phone, let's map them. 
                    // To maintain standard UI keys, let's assign a new ID or find the original contact in our data store.
                    const original = contactsList.find(c => c.name === name && c.phone === phone);
                    parsedContacts.push({
                        id: original ? original.id : `temp-${Date.now()}-${i}`,
                        name,
                        phone
                    });
                }
                resolve(parsedContacts);
            } catch (parseErr) {
                reject(new Error(`Failed to parse C++ output: ${parseErr.message}. Output was: ${stdoutData}`));
            }
        });

        // Write inputs to stdin
        child.stdin.write(`${command}\n`);
        if (command === 'search' || command === 'binary_search') {
            child.stdin.write(`${query}\n`);
        }
        child.stdin.write(`${contactsList.length}\n`);
        contactsList.forEach(c => {
            child.stdin.write(`${c.name}\n`);
            child.stdin.write(`${c.phone}\n`);
        });
        child.stdin.end();
    });
};

// 1. GET /api/contacts - Fetch all contacts
exports.getAllContacts = (req, res) => {
    try {
        const contacts = readContactsFromFile();
        res.status(200).json({
            success: true,
            count: contacts.length,
            data: contacts
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error fetching contacts: ' + err.message
        });
    }
};

// 2. POST /api/contacts - Create contact
exports.createContact = (req, res) => {
    try {
        const { name, phone } = req.body;

        if (!name || !phone) {
            return res.status(400).json({
                success: false,
                message: 'Name and phone number are required.'
            });
        }

        const contacts = readContactsFromFile();

        // Create new contact
        const newContact = {
            id: `contact-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            name: name.trim(),
            phone: phone.trim(),
            createdAt: new Date().toISOString()
        };

        contacts.push(newContact);
        writeContactsToFile(contacts);

        res.status(201).json({
            success: true,
            data: newContact
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error creating contact: ' + err.message
        });
    }
};

// 3. PUT /api/contacts/:id - Update contact
exports.updateContact = (req, res) => {
    try {
        const { id } = req.params;
        const { name, phone } = req.body;

        if (!name || !phone) {
            return res.status(400).json({
                success: false,
                message: 'Name and phone number are required.'
            });
        }

        let contacts = readContactsFromFile();
        const contactIndex = contacts.findIndex(c => c.id === id);

        if (contactIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found.'
            });
        }

        // Update details
        contacts[contactIndex] = {
            ...contacts[contactIndex],
            name: name.trim(),
            phone: phone.trim(),
            updatedAt: new Date().toISOString()
        };

        writeContactsToFile(contacts);

        res.status(200).json({
            success: true,
            data: contacts[contactIndex]
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error updating contact: ' + err.message
        });
    }
};

// 4. DELETE /api/contacts/:id - Delete contact
exports.deleteContact = (req, res) => {
    try {
        const { id } = req.params;

        let contacts = readContactsFromFile();
        const contactIndex = contacts.findIndex(c => c.id === id);

        if (contactIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found.'
            });
        }

        const deletedContact = contacts[contactIndex];
        contacts = contacts.filter(c => c.id !== id);
        writeContactsToFile(contacts);

        res.status(200).json({
            success: true,
            message: 'Contact successfully deleted.',
            data: deletedContact
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error deleting contact: ' + err.message
        });
    }
};

// 5. GET /api/contacts/search - Search contacts (via C++ DSA Linear or Binary Search)
exports.searchContacts = async (req, res) => {
    try {
        const { query, method } = req.query; // 'method' can be 'linear' or 'binary'
        if (!query) {
            // Return all if query is empty
            const contacts = readContactsFromFile();
            return res.status(200).json({ success: true, count: contacts.length, data: contacts });
        }

        const contacts = readContactsFromFile();
        if (contacts.length === 0) {
            return res.status(200).json({ success: true, count: 0, data: [] });
        }

        // Determine C++ command
        const command = method === 'binary' ? 'binary_search' : 'search';

        // Delegate to C++ engine
        const startTime = process.hrtime();
        const results = await runCppEngine(command, query.trim(), contacts);
        const diff = process.hrtime(startTime);
        const executionTimeMs = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(3);

        res.status(200).json({
            success: true,
            count: results.length,
            executionTimeMs,
            engine: `C++ DSA Engine (${command})`,
            data: results
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'C++ DSA search execution failed: ' + err.message
        });
    }
};

// 6. GET /api/contacts/sort - Sort contacts alphabetically (via C++ DSA Merge Sort)
exports.sortContacts = async (req, res) => {
    try {
        const contacts = readContactsFromFile();
        if (contacts.length === 0) {
            return res.status(200).json({ success: true, count: 0, data: [] });
        }

        // Delegate to C++ engine
        const startTime = process.hrtime();
        const results = await runCppEngine('sort', '', contacts);
        const diff = process.hrtime(startTime);
        const executionTimeMs = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(3);

        // Keep sorted contacts in the JSON file permanently or just return? 
        // Returning sorted results is standard, but keeping them sorted represents true sorting application. 
        // Let's write the sorted contacts back so the data store is also permanently sorted!
        writeContactsToFile(results);

        res.status(200).json({
            success: true,
            count: results.length,
            executionTimeMs,
            engine: 'C++ DSA Engine (Merge Sort)',
            data: results
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'C++ DSA sorting execution failed: ' + err.message
        });
    }
};
