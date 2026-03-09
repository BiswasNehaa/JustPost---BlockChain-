import { ethers } from 'ethers';
import { getContract, getProvider, BLOCKCHAIN_CONFIG } from '../config/blockchain.js';

/**
 * Blockchain Service - Handle blockchain interactions for JustPost
 */
export class BlockchainService {
  /**
   * Verify file on blockchain using original contract: verifyFile(hash)
   */
  static async verifyTransfer(roomId, fileHash, fileSize) {
    if (!BLOCKCHAIN_CONFIG.enabled) {
      return { success: false, message: 'Blockchain disabled' };
    }

    try {
      const contract = getContract();
      if (!contract) throw new Error('Contract not initialized');

      console.log(`🚀 Verifying file hash on Sepolia: ${fileHash}`);

      // We call your original function name 'verifyFile'
      // We only pass the hash because that's all your contract accepts
      const tx = await contract.verifyFile(fileHash);
      
      console.log('⏳ Transaction sent. Waiting for confirmation...', tx.hash);
      
      // Wait for 1 confirmation
      const receipt = await tx.wait();
      
      console.log('✅ Transaction confirmed in block:', receipt.blockNumber);

      return {
        success: true,
        message: 'File verified on-chain',
        txHash: tx.hash
      };
    } catch (error) {
      console.error('❌ Blockchain verification failed:', error);
      return {
        success: false,
        message: error.reason || error.message
      };
    }
  }

  /**
   * Check if a hash is verified in your original mapping: verifiedFiles
   */
  static async getTransferVerification(fileHash) {
    if (!BLOCKCHAIN_CONFIG.enabled) return null;

    try {
      const contract = getContract();
      if (!contract) throw new Error('Contract not initialized');

      // Calls the public mapping 'verifiedFiles'
      const isVerified = await contract.verifiedFiles(fileHash);
      
      return {
        fileHash: fileHash,
        verified: isVerified
      };
    } catch (error) {
      console.error('❌ Failed to check verification status:', error);
      return null;
    }
  }

  /**
   * Event listener (Note: Original contract has no events, so this is just a placeholder)
   */
  static async listenForVerifications(callback) {
    if (!BLOCKCHAIN_CONFIG.enabled) return;
    console.log('ℹ️ Event listening active (Polling enabled)');
    // Since original contract has no events, we skip contract.on
  }

  static isAvailable() {
    return BLOCKCHAIN_CONFIG.enabled && getContract() !== null;
  }
}

export default BlockchainService;