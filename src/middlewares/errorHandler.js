export const notFound = (req, res, next) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
};

export const globalErrorHandler = (err, req, res, next) => {
  console.error("❌", err);
  const status = err.statusCode || 500;
  res.status(status).json({
    status: "error",
    message: err.message || "Something went wrong"
  });
};
