
export const getHealth = (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "opsdesk-api",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  });
};
