export const BLOCKCHAIN_CONFIG = {
  // Use your actual deployed contract address here
  contractAddress: import.meta.env.VITE_CONTRACT_ADDRESS || '0xYOUR_ACTUAL_CONTRACT_ADDRESS_HERE',
  
  networks: {
    sepolia: {
      chainId: 11155111,
      name: 'Sepolia Testnet',
      rpcUrl: 'https://rpc.ankr.com/eth_sepolia' // Stable RPC
    }
  },
  
  defaultNetwork: 'sepolia',
  
  features: {
    blockchainEnabled: import.meta.env.VITE_BLOCKCHAIN_ENABLED === 'true',
    // Point this to your NEW Render URL
    backendUrl: 'https://justpost-blockchain.onrender.com'
  }
};

// Updated ABI to match your actual FileVerification contract
export const CONTRACT_ABI = [
  "function verifyFile(string hash) public",
  "function verifiedFiles(string) public view returns (bool)"
];