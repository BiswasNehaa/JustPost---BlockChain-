require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config({ path: "./src/.env" });

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      // Direct URL in case process.env fails
      url: process.env.BLOCKCHAIN_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com",
      // We wrap this in a check to prevent the "empty config" error
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
};