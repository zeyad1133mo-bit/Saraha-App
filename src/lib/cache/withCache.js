import { cacheProvider } from './init.js';

export function withCache(ttl = 3600) {
    return async (req, res, next) => {
        const key = `${req.method}:${req.originalUrl}`;

        try {
            const cached = await cacheProvider.get(key);
            if (cached) {
                res.setHeader('X-Cache', 'HIT');
                return res.json(JSON.parse(cached));
            }

            res.setHeader('X-Cache', 'MISS');
            const originalJson = res.json.bind(res);

            res.json = (body) => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    Promise.resolve(cacheProvider.set(key, JSON.stringify(body), ttl)).catch(() => {});
                }
                return originalJson(body);
            };

            next();
        } catch (error) {
            next(error);
        }
    };
}
