"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const DepthManager_1 = require("./DepthManager");
const ethUsdtMarket = new DepthManager_1.DepthManager("KC-ETH_USDT"); // price of SOL in USDT
const ethInrMarket = new DepthManager_1.DepthManager("I-ETH_INR"); // price of SOL in INR
const usdtInrMarket = new DepthManager_1.DepthManager("I-USDT_INR"); // price of $ in INR
setInterval(() => {
    //   console.log(solInrMarket.getRelevantDepth());
    //   console.log(solUsdtMarket.getRelevantDepth());
    //   console.log(inrUsdtMarket.getRelevantDepth());
    const canGetInr = ethInrMarket.getRelevantDepth().highestBid * 0.99; // INR we get by selling one SOL
    const canGetUsdt = (canGetInr / usdtInrMarket.getRelevantDepth().lowestAsk) * 0.99; // USDT we get by selling our INR
    const canGetSol = (canGetUsdt / ethUsdtMarket.getRelevantDepth().highestBid) * 0.99; // SOL we get by selling our USDT
    console.log(`We can conver 1 ETH into ${canGetSol} ETH`);
}, 2000);
