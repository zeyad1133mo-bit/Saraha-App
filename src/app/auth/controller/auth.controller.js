import { toMs } from '../../../pkg/utils/time.js';
import * as authService from '../service/auth.service.js';
import { validateBody } from '../../../lib/validation/validation.js';
import {
    registerDTO,
    verifyAccountDTO,
    loginDTO,
    sendOtpDTO,
    resetPasswordDTO,
    googleLoginDTO,
    confirmTwoFactorEnableDTO,
    confirmTwoFactorLoginDTO,
} from '../dto/auth.dto.js';

export async function register(req, res, next) {
    try {
        const data = validateBody(registerDTO, req.body);
        const createdUser = await authService.register(data);

        res.status(201).json({
            message: 'Registered successfully',
            success: true,
            data: createdUser,
        });
    } catch (error) {
        next(error);
    }
}

export async function verifyAccount(req, res, next) {
    try {
        const data = validateBody(verifyAccountDTO, req.body);
        const { email, code } = data;
        const updatedUser = await authService.verifyAccount(email, code);

        res.json({
            message: 'Account verified successfully',
            success: true,
            data: updatedUser,
        });
    } catch (error) {
        next(error);
    }
}

export const verifyAcount = verifyAccount;

export async function login(req, res, next) {
    try {
        const data = validateBody(loginDTO, req.body);
        const { email, password } = data;
        const result = await authService.login(email, password);

        if (result.requiresTwoFactor) {
            return res.json({
                message: 'Verification code sent to your email',
                success: true,
                requiresTwoFactor: true,
            });
        }

        res.cookie('access_token', result.token, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: toMs(5, 'hours'),
        });

        res.json({
            message: 'Login successful',
            success: true,
            requiresTwoFactor: false,
        });
    } catch (error) {
        next(error);
    }
}

export async function sendOtp(req, res, next) {
    try {
        const data = validateBody(sendOtpDTO, req.body);
        const { email } = data;
        await authService.sendOtp(email);

        res.json({
            message: 'New OTP sent, check your email',
            success: true,
        });
    } catch (error) {
        next(error);
    }
}

export const sendotp = sendOtp;

export async function resetPassword(req, res, next) {
    try {
        const data = validateBody(resetPasswordDTO, req.body);
        const { email, code, newPassword } = data;
        await authService.resetPassword(email, code, newPassword);

        res.json({
            message: 'Password reset successful',
            success: true,
        });
    } catch (error) {
        next(error);
    }
}

export async function loginWithGoogle(req, res, next) {
    try {
        const data = validateBody(googleLoginDTO, req.body);
        const token = await authService.loginWithGoogle(data.idToken);

        res.cookie('access_token', token, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: toMs(5, 'hours'),
        });

        res.json({
            message: 'User login successful',
            success: true,
        });
    } catch (error) {
        next(error);
    }
}

export async function requestTwoFactorEnable(req, res, next) {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required',
            });
        }

        const result = await authService.requestTwoFactorEnable(userId);

        res.json({
            success: true,
            ...result,
        });
    } catch (error) {
        next(error);
    }
}

export async function confirmTwoFactorEnable(req, res, next) {
    try {
        const data = validateBody(confirmTwoFactorEnableDTO, req.body);
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: 'Authentication required',
            });
        }

        const result = await authService.confirmTwoFactorEnable(userId, data.code);

        res.json({
            success: true,
            message: 'Two-factor authentication enabled successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
}

export async function confirmTwoFactorLogin(req, res, next) {
    try {
        const data = validateBody(confirmTwoFactorLoginDTO, req.body);
        const token = await authService.confirmTwoFactorLogin(data.email, data.code);

        res.cookie('access_token', token, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: toMs(5, 'hours'),
        });

        res.json({
            message: 'Login successful',
            success: true,
        });
    } catch (error) {
        next(error);
    }
}
