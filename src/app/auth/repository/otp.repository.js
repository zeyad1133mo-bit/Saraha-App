import { OTP } from '../model/otp.model.js';

export async function createOTP(otpData) {
    return await OTP.create(otpData);
}

export async function getOtpByEmail(email, purpose) {
    const query = { email };
    if (purpose) query.purpose = purpose;
    return await OTP.findOne(query).sort({ createdAt: -1 });
}

export async function deleteOtp(email, purpose) {
    const query = { email };
    if (purpose) query.purpose = purpose;
    return await OTP.deleteMany(query);
}

export async function findOTP(email, code, purpose) {
    const query = { email, code };
    if (purpose) query.purpose = purpose;
    return await OTP.findOne(query).sort({ createdAt: -1 });
}

// Backward-compatible names (old code used these)
export const deleteOTPsByEmail = async (email, purpose) => deleteOtp(email, purpose);
