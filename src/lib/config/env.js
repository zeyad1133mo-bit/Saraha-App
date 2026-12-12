import { config } from 'dotenv';
import { z } from 'zod';

config();

const schema = z.object({
    PORT: z.string().default('3000'),

    MONGODB_URL: z.string(),

    MAIL_PASS: z.string().optional(),
    MAIL_USER: z.string().trim().toLowerCase().optional(),

    JWT_ACCESS_SECRET: z.string(),

    GOOGLE_WEB_OAUTH_CLIENT_ID: z.string().optional(),

    REDIS_HOST: z.string().default('127.0.0.1'),
    REDIS_PORT: z.string().default('6379'),
    REDIS_PASSWORD: z.string().optional().default(''),
});

const parsed = schema.parse(process.env);

export const env = {
    port: Number(parsed.PORT),
    db: {
        url: parsed.MONGODB_URL,
    },
    google: {
        webClientId: parsed.GOOGLE_WEB_OAUTH_CLIENT_ID,
        iosClientId: parsed.GOOGLE_WEB_OAUTH_CLIENT_ID,
    },
    redis: {
        host: parsed.REDIS_HOST,
        port: Number(parsed.REDIS_PORT),
        password: parsed.REDIS_PASSWORD,
    },
    nodemailer: {
        user: parsed.MAIL_USER,
        password: parsed.MAIL_PASS,
    },
    jwt: {
        secret: parsed.JWT_ACCESS_SECRET,
    },
    payments: {},
    aws: {},
};
