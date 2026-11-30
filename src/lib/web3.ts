import { ethers } from "ethers";

export const CONTRACT_ADDRESS = "0xC3920E0B9c7f1bc835F7C9DA236FEFD234775c70";

export const CONTRACT_ABI = [
  "function admin() view returns (address)",
  "function registerProduct(string _productId, string _brandName, string _productName, string _batchNumber, uint256 _mfgDate) external",
  "function verifyProduct(string _productId) external returns (bool isAuthentic, string brandName, string productName, string batchNumber, uint256 manufacturingDate, uint256 totalScans)",
  "function getProductInfo(string _productId) external view returns (tuple(string productId, string brandName, string productName, string batchNumber, uint256 manufacturingDate, uint256 scanCount, bool isRegistered))",
  "function products(string) view returns (string productId, string brandName, string productName, string batchNumber, uint256 manufacturingDate, uint256 scanCount, bool isRegistered)"
];

const ARBITRUM_SEPOLIA_RPC = "https://sepolia-rollup.arbitrum.io/rpc";

export const getProviderAndSigner = async () => {
  if (typeof window === "undefined" || !(window as any).ethereum) {
    throw new Error("MetaMask extension not installed!");
  }
  const provider = new ethers.BrowserProvider((window as any).ethereum);
  const signer = await provider.getSigner();
  return { provider, signer };
};

export const connectWallet = async () => {
  if (typeof window !== "undefined" && (window as any).ethereum) {
    try {
      const accounts = await (window as any).ethereum.request({
        method: "eth_requestAccounts",
      });
      return { account: accounts[0] };
    } catch (err) {
      console.error("User rejected wallet connection", err);
      return null;
    }
  } else {
    alert("Please install MetaMask extension!");
    return null;
  }
};

export const getContract = async () => {
  const { signer } = await getProviderAndSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
};

// 1. Register Product On Chain
export const registerProductOnChain = async (
  productId: string,
  brandName: string,
  productName: string,
  batchNumber: string,
  mfgDateTimestamp?: number
) => {
  try {
    const contract = await getContract();
    const { provider } = await getProviderAndSigner();
    
    const cleanId = productId.trim();
    const mfgDate = mfgDateTimestamp || Math.floor(Date.now() / 1000);
    const feeData = await provider.getFeeData();

    // Base Fee fluctuations se bachne ke liye 2.5x multiplier Buffer
    const maxFeePerGas = feeData.maxFeePerGas 
      ? (feeData.maxFeePerGas * 25n) / 10n 
      : ethers.parseUnits("0.5", "gwei");

    const maxPriorityFeePerGas = feeData.maxPriorityFeePerGas 
      ? (feeData.maxPriorityFeePerGas * 20n) / 10n 
      : ethers.parseUnits("0.1", "gwei");

    const tx = await contract.registerProduct(
      cleanId,
      brandName,
      productName,
      batchNumber,
      mfgDate,
      {
        maxFeePerGas,
        maxPriorityFeePerGas,
        gasLimit: 500000n
      }
    );

    console.log("Transaction sent. Hash:", tx.hash);
    const receipt = await tx.wait();
    console.log("Transaction confirmed:", receipt);
    return receipt;
  } catch (error: any) {
    console.error("Error in registerProductOnChain:", error);
    throw error;
  }
};

// 2. Fetch Product Info safely using Public RPC Fallback (Free Read Operation)
export const getProductInfoFromChain = async (productId: string) => {
  try {
    let provider: ethers.Provider;

    // Direct Web3 wallet provider use karein, fallback ke roop me Arbitrum Public RPC
    if (typeof window !== "undefined" && (window as any).ethereum) {
      provider = new ethers.BrowserProvider((window as any).ethereum);
    } else {
      provider = new ethers.JsonRpcProvider(ARBITRUM_SEPOLIA_RPC);
    }

    const cleanId = productId.trim();

    // Verify contract byte code existence
    const codeAtAddress = await provider.getCode(CONTRACT_ADDRESS);
    if (codeAtAddress === "0x" || codeAtAddress === "0x0") {
      console.error(`Contract address ${CONTRACT_ADDRESS} not found on connected network! Fallback to JsonRpcProvider.`);
      provider = new ethers.JsonRpcProvider(ARBITRUM_SEPOLIA_RPC);
    }

    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);

    let rawData: any;
    try {
      rawData = await contract.getProductInfo(cleanId);
    } catch {
      // Fallback to public products mapping if tuple accessor fails
      rawData = await contract.products(cleanId);
    }

    if (!rawData) return null;

    // Handle Ethers v6 tuple response structure
    const p = rawData[0] && typeof rawData[0] === "object" ? rawData[0] : rawData;

    const pId = String(p.productId ?? p[0] ?? "");
    const isRegistered = Boolean(p.isRegistered ?? p[6]);

    // Product check validation
    if (!isRegistered && pId === "") {
      return null;
    }

    return {
      isRegistered: true,
      productId: pId || cleanId,
      brandName: String(p.brandName ?? p[1] ?? "Unknown"),
      productName: String(p.productName ?? p[2] ?? "Unknown"),
      batchNumber: String(p.batchNumber ?? p[3] ?? "N/A"),
      manufacturingDate: Number(p.manufacturingDate ?? p[4] ?? 0),
      scanCount: Number(p.scanCount ?? p[5] ?? 1),
    };
  } catch (error) {
    console.error("Error fetching product info from chain:", error);
    return null;
  }
};

// 3. Scan & Increment Scan Count On-Chain with Dynamic Gas Adjustment
export const verifyProductOnChain = async (productId: string) => {
  try {
    const contract = await getContract();
    const { provider } = await getProviderAndSigner();
    const cleanId = productId.trim();

    const feeData = await provider.getFeeData();

    // Base Fee fluctuation buffer for Arbitrum Rollup
    const maxFeePerGas = feeData.maxFeePerGas 
      ? (feeData.maxFeePerGas * 25n) / 10n 
      : ethers.parseUnits("0.5", "gwei");

    const maxPriorityFeePerGas = feeData.maxPriorityFeePerGas 
      ? (feeData.maxPriorityFeePerGas * 20n) / 10n 
      : ethers.parseUnits("0.1", "gwei");

    const tx = await contract.verifyProduct(cleanId, {
      maxFeePerGas,
      maxPriorityFeePerGas,
      gasLimit: 300000n
    });

    const receipt = await tx.wait();
    return receipt;
  } catch (error) {
    console.error("Error verifying product:", error);
    throw error;
  }
};