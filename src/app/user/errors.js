import { AppError } from '../../lib/error/error.js';

export const userNotExist = new AppError('User not exist', 404);
export const userAlreadyExist = new AppError('User already exists', 409);
export const userAlreadyVerified = new AppError('User already verified', 400);
export const userNotVerified = new AppError('User not verified', 403);

// master-style aliases
export const userAlreadyExists = userAlreadyExist;
