const User = require('../models/User');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
exports.getStats = async (req, res, next) => {
    try {
        const totalUsers = await User.countDocuments({ isDeleted: false });
        const activeUsers = await User.countDocuments({ isDeleted: false, isActive: true });

        // Calculate new users today
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const newUsersToday = await User.countDocuments({
            isDeleted: false,
            createdAt: { $gte: today },
        });

        // Monthly registration stats for chart
        const monthlyStats = await User.aggregate([
            {
                $match: { isDeleted: false },
            },
            {
                $group: {
                    _id: { $month: '$createdAt' },
                    count: { $sum: 1 },
                },
            },
            { $sort: { _id: 1 } },
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                activeUsers,
                newUsersToday,
                monthlyStats,
            },
        });
    } catch (err) {
        next(err);
    }
};
