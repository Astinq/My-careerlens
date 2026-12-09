const rawCors = process.env.CORS_ORIGIN;
const corsOrigin = rawCors
  ? rawCors.split(',').map((origin) => origin.trim()).filter(Boolean)
  : process.env.NODE_ENV === 'production'
    ? true
    : 'http://localhost:3000';

module.exports = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/mycareerlens',
  corsOrigin,
};
