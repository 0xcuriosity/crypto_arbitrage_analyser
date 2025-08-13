import axios from "axios";
interface OrderBook {
  timestamp: string;
  asks: {
    [key: string]: string;
  };
  bids: {
    [key: string]: string;
  };
}
export class DepthManager {
  private market: string;
  private bids: {
    [key: string]: string;
  };
  private asks: {
    [key: string]: string;
  };

  constructor(market: string) {
    this.market = market;
    this.bids = {};
    this.asks = {};
    setInterval(() => {
      this.pollMarket();
    }, 3000);
  }
  async pollMarket() {
    const response = await axios.get<OrderBook>(
      `https://public.coindcx.com/market_data/orderbook?pair=${this.market}`
    );
    this.asks = response.data.asks;
    this.bids = response.data.bids;
  }
  getRelevantDepth() {
    let highestBid = -Number.MAX_VALUE;
    let lowestAsk = Number.MAX_VALUE;

    Object.keys(this.bids).map((x) => {
      if (parseFloat(x) > highestBid) {
        highestBid = parseFloat(x);
      }
    });

    Object.keys(this.asks).map((x) => {
      if (parseFloat(x) < lowestAsk) {
        lowestAsk = parseFloat(x);
      }
    });
    return {
      highestBid,
      lowestAsk,
    };
  }
}
