const hre = require("hardhat");

async function main() {
  console.log("🚀 Starting deployment...");
  
  // 1. Get the contract
  const Contract = await hre.ethers.getContractFactory("FileVerification");
  
  // 2. Deploy it
  const contract = await Contract.deploy();
  
  // 3. Wait for it to be finished
  await contract.waitForDeployment(); 

  // 4. PRINT THE ADDRESS (This is what we missed!)
  const address = await contract.getAddress();
  console.log("✅ Contract deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});