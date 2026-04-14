// Ping Render.com backend every 14 minutes to prevent sleep
export const startKeepAlive = () => {
  const ping = () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/health`, {
      method: 'GET',
      signal: controller.signal,
    })
      .catch(() => {})
      .finally(() => clearTimeout(timer));
  };

  // Ping immediately then every 14 minutes to prevent Render.com free tier sleep
  ping();
  return setInterval(ping, 14 * 60 * 1000);
};
