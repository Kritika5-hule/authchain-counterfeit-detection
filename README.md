# 🔗 AuthChain – Blockchain-Based Counterfeit Product Detection System

A full-stack decentralized supply-chain verification platform powered by **Ethereum Smart Contracts (Solidity)**, **React**, **Node.js/Express**, and **MongoDB**. AuthChain enables manufacturers to register authentic products on-chain and off-chain while allowing consumers to verify product genuineness in real time via QR codes.

## 🚀 Key Features
- **Hybrid On-Chain & Off-Chain Architecture:** Stores immutable product hashes and ownership transfers on the blockchain (`AuthChain.sol`) while managing product metadata, user profiles, and scan logs in **MongoDB**.
- **QR Code Generation & Instant Verification:** Automatically generates unique QR codes upon product registration; consumers can scan or enter product IDs to verify authenticity in real time.
- **End-to-End Supply Chain Tracking:** Transparent lifecycle tracking across Manufacturer, Distributor, Retailer, and Consumer stages.
- **Role-Based Dashboards & Reporting:** Dedicated views for brands, verification history, counterfeit alerts, and user rewards.

## 🛠️ Tech Stack
- **Blockchain & Smart Contracts:** Solidity (`v0.8.20`), Hardhat/Artifacts, Web3.js / Ethers.js
- **Frontend:** React.js, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js, REST APIs
- **Database:** MongoDB

## ⚙️ Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Kritika5-hule/authchain-counterfeit-detection.git](https://github.com/Kritika5-hule/authchain-counterfeit-detection.git)
   cd authchain-counterfeit-detection
