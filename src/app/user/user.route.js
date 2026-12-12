import { Router } from 'express';
import * as userController from './controller/user.controller.js';
import { withCache } from '../../lib/cache/withCache.js';

const userRouter = Router();

userRouter.get('/get-all-users', withCache(), userController.getAllUsers);

export default userRouter;
