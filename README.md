# pump.fun-6h-paper Trading Bot

MakeFun competition entry - a 6h-paper style trading bot for the pump.fun platform.

## Project Structure

```
bot/
├── .git/                     # Git repository
├── package.json              # Project dependencies and scripts
├── src/                      # Source code directory
│   └── index.js              # Main bot implementation
├── .env.example              # Environment variable configuration
└── README.md                 # This file
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file and fill in your settings:

```bash
cp .env.example .env
```

Edit `.env` with your pump.fun API credentials and trading parameters.

### 3. Run the Bot

**Paper Trading (recommended for competition):**

```bash
npm start
```

**Live Trading:**

Set `PAPER_TRADING=false` in your `.env` file, but be cautious with real funds.

## 6h-Paper Strategy

The bot implements a 6-hour paper trading strategy:

- **Trade Interval**: Every 6 hours
- **Position Sizing**: Configurable percentage of available balance (default: 10%)
- **Trade Amount**: Bounded between min and max USD values
- **Paper Trading Mode**: Simulated trading without real funds

## Configuration

Key parameters in `src/index.js` and `.env`:

| Parameter | Description | Default |
|-----------|-------------|---------|
| `POSITION_SIZE` | Percentage of balance per trade | 0.1 (10%) |
| `MAX_TRADE_AMOUNT` | Maximum USD per trade | 10 |
| `MIN_TRADE_AMOUNT` | Minimum USD per trade | 1 |
| `TRADE_INTERVAL_MS` | Time between trades | 21600000 (6 hours) |
| `PAPER_TRADING` | Enable simulated trading | true |

## Competition Notes

- This bot is designed for the MakeFun competition
- Paper trading mode ensures no real funds are at risk
- The 6h-paper strategy trades every 6 hours as specified
- Add your unique strategy logic in `src/index.js`

## License

MIT

[![make.fun · u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![rank](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/uvpk2754c14u-netizen/makefun-u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1-d5e3273d/rank.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![reward](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/uvpk2754c14u-netizen/makefun-u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1-d5e3273d/reward.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
