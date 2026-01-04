const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const { Parser } = require('json2csv');

// @desc    Get all users (with search, filter, pagination)
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getUsers = async (req, res, next) => {
    try {
        let query;

        // Copy req.query
        const reqQuery = { ...req.query };

        // Fields to exclude
        const removeFields = ['select', 'sort', 'page', 'limit', 'search'];

        // Loop over removeFields and delete them from reqQuery
        removeFields.forEach((param) => delete reqQuery[param]);

        // Add soft delete filter
        reqQuery.isDeleted = false;

        // Search functionality
        if (req.query.search) {
            reqQuery.$or = [
                { name: { $regex: req.query.search, $options: 'i' } },
                { email: { $regex: req.query.search, $options: 'i' } },
            ];
        }

        query = User.find(reqQuery);

        // Select Fields
        if (req.query.select) {
            const fields = req.query.select.split(',').join(' ');
            query = query.select(fields);
        }

        // Sort
        if (req.query.sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort('-createdAt');
        }

        // Pagination
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const total = await User.countDocuments(reqQuery);

        query = query.skip(startIndex).limit(limit);

        // Executing query
        const users = await query;

        // Pagination result
        const pagination = {};

        if (endIndex < total) {
            pagination.next = {
                page: page + 1,
                limit,
            };
        }

        if (startIndex > 0) {
            pagination.prev = {
                page: page - 1,
                limit,
            };
        }

        res.status(200).json({
            success: true,
            count: users.length,
            total,
            pagination,
            data: users,
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update user role/status
// @route   PUT /api/admin/users/:id
// @access  Private/Admin
exports.updateUser = async (req, res, next) => {
    try {
        const { role, isActive } = req.body;
        let user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        user = await User.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        // Create Audit Log
        await AuditLog.create({
            adminId: req.user.id,
            action: 'UPDATE_USER',
            targetUserId: user._id,
            details: `Updated fields: ${Object.keys(req.body).join(', ')}`,
        });

        res.status(200).json({
            success: true,
            data: user,
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Soft delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        user.isDeleted = true;
        await user.save();

        // Create Audit Log
        await AuditLog.create({
            adminId: req.user.id,
            action: 'SOFT_DELETE_USER',
            targetUserId: user._id,
        });

        res.status(200).json({
            success: true,
            message: 'User soft deleted successfully',
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Export users data to CSV
// @route   GET /api/admin/export
// @access  Private/Admin
exports.exportUsers = async (req, res, next) => {
    try {
        const users = await User.find({ isDeleted: false }).select('name email role isActive createdAt');

        const fields = ['name', 'email', 'role', 'isActive', 'createdAt'];
        const opts = { fields };
        const parser = new Parser(opts);
        const csv = parser.parse(users);

        res.header('Content-Type', 'text/csv');
        res.attachment('users.csv');
        return res.send(csv);
    } catch (err) {
        next(err);
    }
};
