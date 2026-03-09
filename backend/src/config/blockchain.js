import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

// Blockchain configuration
export const BLOCKCHAIN_CONFIG = {
  enabled: process.env.BLOCKCHAIN_ENABLED === 'true',
  network: process.env.BLOCKCHAIN_NETWORK || 'sepolia',
  contractAddress: process.env.CONTRACT_ADDRESS,
  rpcUrl: process.env.RPC_URL || 'https://rpc.ankr.com/eth_sepolia', 
  privateKey: process.env.PRIVATE_KEY
};

let provider = null;
let contract = null;
let wallet = null;

export const initBlockchain = async () => {
  if (!BLOCKCHAIN_CONFIG.enabled) {
    console.log('⚠️ Blockchain features disabled');
    return null;
  }

  try {
    // Initialize provider with polling to prevent "Filter Not Found" crashes
    provider = new ethers.JsonRpcProvider(BLOCKCHAIN_CONFIG.rpcUrl, null, {
      staticNetwork: true,
    });
    
    // Check for updates every 10 seconds to keep the connection stable
    provider.pollingInterval = 10000; 

    // ABI MATCHING YOUR ORIGINAL CONTRACT EXACTLY
    const contractABI = [
      "function verifyFile(string hash) public",
      "function verifiedFiles(string) public view returns (bool)"
    ];

    // Initialize Signer (Wallet) using your Private Key from .env
    if (BLOCKCHAIN_CONFIG.privateKey) {
      wallet = new ethers.Wallet(BLOCKCHAIN_CONFIG.privateKey, provider);
      contract = new ethers.Contract(BLOCKCHAIN_CONFIG.contractAddress, contractABI, wallet);
      console.log('✅ Blockchain initialized with Signer (Original Contract)');
    } else {
      contract = new ethers.Contract(BLOCKCHAIN_CONFIG.contractAddress, contractABI, provider);
      console.log('⚠️ Blockchain initialized in Read-Only mode');
    }

    return contract;
  } catch (error) {
    console.error('❌ Blockchain initialization failed:', error.message);
    return null;
  }
};

export const getProvider = () => provider;
export const getContract = () => contract;

export default {
  BLOCKCHAIN_CONFIG,
  initBlockchain,
  getProvider,
  getContract
};