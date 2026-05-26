const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

// Define API routing for contacts
router.get('/', contactController.getAllContacts);
router.post('/', contactController.createContact);
router.put('/:id', contactController.updateContact);
router.delete('/:id', contactController.deleteContact);
router.get('/search', contactController.searchContacts);
router.get('/sort', contactController.sortContacts);

module.exports = router;
