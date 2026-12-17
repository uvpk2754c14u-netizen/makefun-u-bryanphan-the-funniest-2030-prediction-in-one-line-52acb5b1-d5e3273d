// Pump.fun-6h-paper style trading bot
// MakeFun competition entry

require('dotenv').config();
const axios = require('axios');

// Configuration: read from environment variables with defaults
const CONFIG = {
  // Pump.fun API endpoints
  pumpfunBaseUrl: process.env.PUMPFUN_BASE_URL || 'https://pump.fun.api',

  // 6h-paper strategy parameters (from env with defaults)
  positionSize: parseFloat(process.env.POSITION_SIZE) || 0.1,      // 10% of available balance
  maxTradeAmount: parseFloat(process.env.MAX_TRADE_AMOUNT) || 10,   // Maximum USD amount per trade
  minTradeAmount: parseFloat(process.env.MIN_TRADE_AMOUNT) || 1,    // Minimum USD amount per trade

  // Trading frequency (from env with defaults)
  tradeIntervalMs: process.env.TRADE_INTERVAL_MS 
    ? parseInt(process.env.TRADE_INTERVAL_MS, 10) 
    : 6 * 60 * 60 * 1000, // 6 hours in milliseconds

  // Paper trading mode (from env with default)
  paperTrading: process.env.PAPER_TRADING !== 'false', // true by default

  // Additional strategy parameters (from env with defaults)
  minProfitMargin: parseFloat(process.env.MIN_PROFIT_MARGIN) || 0.05,  // 5% minimum profit to take
  maxLossCutoff: parseFloat(process.env.MAX_LOSS_CUTOFF) || 0.15,      // 15% maximum loss to cut

  // Wallet (for real trading)
  walletPrivateKey: process.env.WALLET_PRIVATE_KEY || '',
};

// State
let availableBalance = 0;

// Fetch latest token info from pump.fun
async function fetchTokenInfo() {
  try {
    const response = await axios.get(`${CONFIG.pumpfunBaseUrl}/token-info`);
    const data = response.data;

    // Extract available balance from token info if available
    // Typical pump.fun token info may include balance, price, liquidity, etc.
    if (data && data.availableBalance !== undefined) {
      availableBalance = data.availableBalance;
    } else if (data && data.balance !== undefined) {
      availableBalance = data.balance;
    } else if (data && data.currentBalance !== undefined) {
      availableBalance = data.currentBalance;
    }

    console.log(`Fetched token info, available balance: ${availableBalance}`);
    return data;
  } catch (error) {
    console.error('Error fetching token info:', error.message);
    return null;
  }
}

// Execute a trade based on 6h-paper strategy
async function executeTrade() {
  const tokenInfo = fetchTokenInfo();
  if (!tokenInfo) {
    console.log('Could not fetch token info, skipping trade');
    return;
  }

  // 6h-paper strategy logic
  // Calculate base trade amount: percentage of available balance, bounded by min/max
  const baseTradeAmount = availableBalance * CONFIG.positionSize;
  const tradeAmount = Math.max(
    CONFIG.minTradeAmount,
    Math.min(CONFIG.maxTradeAmount, baseTradeAmount)
  );

  console.log(`Executing trade: ${tradeAmount} USD (base: ${baseTradeAmount.toFixed(2)} USD)`);
  console.log(`Token info: ${JSON.stringify(tokenInfo)}`);

  // Check min profit margin and max loss cutoff if we have position data
  if (tokenInfo && tokenInfo.price !== undefined && tokenInfo.initialPrice !== undefined) {
    const priceChange = (tokenInfo.price - tokenInfo.initialPrice) / tokenInfo.initialPrice;
    const profitMargin = Math.abs(priceChange);

    if (profitMargin >= CONFIG.minProfitMargin) {
      console.log(`Profit margin (${(profitMargin * 100).toFixed(2)}%) meets minimum threshold (${(CONFIG.minProfitMargin * 100).toFixed(2)}%) - consider taking profit`);
    }
    if (profitMargin >= CONFIG.maxLossCutoff) {
      console.log(`Loss cutoff reached (${(profitMargin * 100).toFixed(2)}%) - considering stop-loss`);
    }
  }

  // In paper trading mode, just log the trade
  if (CONFIG.paperTrading) {
    availableBalance -= tradeAmount;
    console.log(`Paper trade executed. Remaining balance: ${availableBalance} USD`);
    console.log(`Trade notes: positionSize=${CONFIG.positionSize}, minTrade=${CONFIG.minTradeAmount}, maxTrade=${CONFIG.maxTradeAmount}`);
  } else {
    // Execute real trade via pump.fun API
    try {
      const tradePayload = {
        amount: tradeAmount,
      };

      // Add wallet private key if available and not in paper mode
      if (CONFIG.walletPrivateKey) {
        tradePayload.privateKey = CONFIG.walletPrivateKey;
      }

      // Add additional strategy parameters
      if (tokenInfo && tokenInfo.price !== undefined) {
        tradePayload.currentPrice = tokenInfo.price;
        if (tokenInfo.initialPrice !== undefined) {
          tradePayload.initialPrice = tokenInfo.initialPrice;
        }
      }

      const response = await axios.post(`${CONFIG.pumpfunBaseUrl}/trade`, tradePayload);
      console.log('Trade executed successfully:', response.data);
      availableBalance -= tradeAmount;
    } catch (error) {
      console.error('Error executing trade:', error.message);
    }
  }
}

// Main loop - run trading strategy every 6 hours
async function runTradingLoop() {
  console.log('Starting pump.fun-6h-paper trading bot...');
  console.log(`Paper trading mode: ${CONFIG.paperTrading ? 'ENABLED' : 'DISABLED'}`);
  
  // Initial balance fetch
  await fetchTokenInfo();
  
  // Run first trade immediately
  await executeTrade();
  
  // Set up interval for subsequent trades
  const intervalId = setInterval(() => {
    console.log(`Running scheduled trade at ${new Date().toISOString()}...`);
    executeTrade();
  }, CONFIG.tradeIntervalMs);
  
  // Handle graceful shutdown
  process.on('SIGINT', () => {
    console.log('Received SIGINT, shutting down gracefully...');
    clearInterval(intervalId);
    process.exit(0);
  });
}

// Start the bot
runTradingLoop().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});