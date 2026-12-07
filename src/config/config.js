require('dotenv').config();

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/digit_game_db',
  jwtSecret: process.env.JWT_SECRET || 'fallback_secret_key_change_in_prod',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  backendUrl: (process.env.BACKEND_URL || '').replace(/\/+$/, ''),
  slotDurationMinutes: parseInt(process.env.SLOT_DURATION_MINUTES || '10', 10),
  defaultSingleMultiplier: parseFloat(process.env.DEFAULT_SINGLE_MULTIPLIER || '2'),
  defaultDoubleMultiplier: parseFloat(process.env.DEFAULT_DOUBLE_MULTIPLIER || '2'),
  qfixCallbackUrl: process.env.QFIX_CALLBACK_URL || '',
  coinsPerInr: parseFloat(process.env.COINS_PER_INR || '1'),
  minWithdrawalCoins: parseInt(process.env.MIN_WITHDRAWAL_COINS || '100', 10)
};
