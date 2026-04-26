import { healthCheck } from "src/shared/health.js";

const health = healthCheck();
console.log(`Health status: ${health.status}, Timestamp: ${health.timestamp}`);