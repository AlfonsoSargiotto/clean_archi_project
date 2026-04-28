export type HealthResponse = {
  status: string;
  timestamp: number;
};

export const healthCheck = (): HealthResponse => ({
  status: 'ok',
  timestamp: Date.now(),
});