const redis = require('redis');
require('dotenv').config();

let redisClient = null;
let redisAvailable = false;
let hasLoggedRedisError = false;

const initRedis = async () => {
  try {
    redisClient = redis.createClient({
      host: process.env.REDIS_HOST || 'localhost',
      port: process.env.REDIS_PORT || 6379,
    });

    redisClient.on('error', (err) => {
      if (!hasLoggedRedisError) {
        console.warn('Redis error (non-fatal):', err.message || 'Connection refused');
        hasLoggedRedisError = true;
      }
      redisAvailable = false;
    });

    redisClient.on('connect', () => {
      console.log('Connected to Redis');
      redisAvailable = true;
    });

    redisClient.on('end', () => {
      redisAvailable = false;
    });

    await redisClient.connect();
  } catch (err) {
    console.warn('Redis unavailable, running without cache:', err.message);
    redisAvailable = false;
  }
};

// Initialize on module load
initRedis();

const getFromCache = async (key) => {
  if (!redisAvailable || !redisClient) return null;
  try {
    const cached = await redisClient.get(key);
    return cached ? JSON.parse(cached) : null;
  } catch (err) {
    console.warn('Redis GET failed:', err.message);
    return null;
  }
};

const setToCache = async (key, value, expireSeconds = 3600) => {
  if (!redisAvailable || !redisClient) return;
  try {
    await redisClient.set(key, JSON.stringify(value), { EX: expireSeconds });
  } catch (err) {
    console.warn('Redis SET failed:', err.message);
  }
};

const deleteFromCache = async (key) => {
  if (!redisAvailable || !redisClient) return;
  try {
    await redisClient.del(key);
  } catch (err) {
    console.warn('Redis DEL failed:', err.message);
  }
};

module.exports = {
  redisClient,
  getFromCache,
  setToCache,
  deleteFromCache,
};