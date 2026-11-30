import hre from "hardhat";
import { ethers } from "ethers";

async function main() {
  // Hardhat compiler se compiled contract artifact load karein
  const artifact = await hre.artifacts.readArtifact("AuthChain");

  // Private key (0x prefix ke saath)
  const privateKey = "0xf103896dc32113114c8bb07321f4597ca8c6e7a744bcaf933f3c41f7a628078f";

  // Arbitrum Sepolia network provider aur wallet signer banayein
  const provider = new ethers.JsonRpcProvider("https://sepolia-rollup.arbitrum.io/rpc");
  const wallet = new ethers.Wallet(privateKey, provider);

  console.log("Deploying AuthChain to Arbitrum Sepolia using account:", wallet.address);

  // ContractFactory initialize karke deploy karein
  const factory = new ethers.ContractFactory(artifact.abi, artifact.bytecode, wallet);

  const contract = await factory.deploy();
  console.log("Transaction sent! Waiting for confirmation...");
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("----------------------------------------------");
  console.log("AuthChain contract deployed successfully to:", address);
  console.log("----------------------------------------------");
}

main().catch((error) => {
  console.error("Deployment Failed:", error);
  process.exitCode = 1;
});