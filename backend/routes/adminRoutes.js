const express = require('express');
const {
    getUsers,
    updateUser,
    deleteUser,
    exportUsers,
} = require('../controllers/adminController');
const { getStats } = require('../controllers/statsController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes here are protected and require Admin role
router.use(protect);
router.use(authorize('Admin'));

router.get('/users', getUsers);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.get('/export', exportUsers);
router.get('/stats', getStats);

module.exports = router;
