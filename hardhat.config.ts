import { HardhatUserConfig } from "hardhat/config";
import hardhatEthers from "@nomicfoundation/hardhat-ethers";

const config: HardhatUserConfig = {
  solidity: "0.8.20",
  plugins: [hardhatEthers],
  networks: {
    arbitrumSepolia: {
      type: "http",
      url: "https://sepolia-rollup.arbitrum.io/rpc",
      accounts: ["0xf103896dc32113114c8bb07321f4597ca8c6e7a744bcaf933f3c41f7a628078f"],
      chainId: 421614,
    },
  },
};

export default config;