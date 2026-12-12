import { User } from '../model/user.model.js';

export async function getAllUsers(req, res, next) {
    try {
        const data = await User.find({ isDeleted: false }).select('-password');

        res.json({
            message: 'Users retrieved successfully',
            success: true,
            data,
        });
    } catch (error) {
        next(error);
    }
}
