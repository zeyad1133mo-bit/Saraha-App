import { User } from '../model/user.model.js';

export async function updateUserByEmail(email, updatedData) {
    return await User.findOneAndUpdate(
        { email: email },
        updatedData,
        { returnDocument: 'after' }
    ).select('-password');
}

export async function deleteUserById(id) {
    return await User.deleteOne({ _id: id });
}

export async function findUserById(id) {
    return await User.findOne({ _id: id, isDeleted: false }, { password: 0 }, {});
}
