// This script deploys the MultiWill contract using ethers.js and viem
import { ethers } from "ethers";
import fs from "fs";
import path from "path";

// Celo Sepolia RPC
const CELO_SEPOLIA_RPC = "https://forno.celo-sepolia.celo-testnet.org/";

// Read compiled contract (assume ABI and bytecode are available)
const CONTRACT_PATH = path.resolve("./artifacts/contracts/MultiWill.sol/MultiWill.json");
const contractJson = JSON.parse(fs.readFileSync(CONTRACT_PATH, "utf8"));

async function main() {
  // Use a private key (replace with your testnet private key or use env var)
  const PRIVATE_KEY = process.env.PRIVATE_KEY;
  if (!PRIVATE_KEY) throw new Error("Set PRIVATE_KEY in your environment");

  const provider = new ethers.JsonRpcProvider(CELO_SEPOLIA_RPC);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

  const factory = new ethers.ContractFactory(contractJson.abi, contractJson.bytecode, wallet);
  const contract = await factory.deploy();
  await contract.waitForDeployment();
  console.log("Contract deployed at:", contract.target);
}

main().catch(console.error);
