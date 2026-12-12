import * as userRepository from '../repository/user.repository.js';

export async function getUserById(userId) {
    return await userRepository.findUserById(userId);
}
