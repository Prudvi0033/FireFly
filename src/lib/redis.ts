import {createClient} from 'redis'

if (!process.env.REDIS_URL) {
  throw new Error("❌ REDIS_URL is not set in environment variables");
}

const redis = createClient({
    url: process.env.REDIS_URL 
})

redis.on("error", (err) => console.log("Redis Client Error", err));

(async () => {
  if (!redis.isOpen) {
    await redis.connect();
    console.log("Redis is running");
  }
})();

export default redis;