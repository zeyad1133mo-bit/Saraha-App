/**
 * @typedef {Object} ICacheProvider
 * @property {(key: string, value: string|number, ttl: number) => Promise<string>} set
 * @property {(key: string) => Promise<string|null>} get
 * @property {(key: string) => Promise<number>} del
 * @property {(key: string) => Promise<number|null>} ttl
 */

export {};
