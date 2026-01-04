const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema(
    {
        adminId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        action: {
            type: String,
            required: true,
            // e.g., 'UPDATE_ROLE', 'ACTIVATE_USER', 'DEACTIVATE_USER', 'DELETE_USER'
        },
        targetUserId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        details: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('AuditLog', auditLogSchema);
