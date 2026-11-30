// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AuthChain {
    address public admin;

    struct Product {
        string productId;      // Unique SKU / Serial Number
        string brandName;      // e.g. "L'Oréal" or "Lakmé"
        string productName;    // e.g. "Matte Lipstick - Red 01"
        string batchNumber;    // Batch ID
        uint256 manufacturingDate; 
        uint256 scanCount;     // Counterfeit detection indicator
        bool isRegistered;
    }

    // Product ID -> Product Details
    mapping(string => Product) private products;

    // Events
    event ProductRegistered(string indexed productId, string brandName, string productName);
    event ProductScanned(string indexed productId, uint256 scanCount);

    modifier onlyAdmin() {
        require(msg.sender == admin, "AuthChain: Only Admin can perform this action");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    /**
     * @notice Brand / Manufacturer registers a legitimate beauty product
     */
    function registerProduct(
        string memory _productId,
        string memory _brandName,
        string memory _productName,
        string memory _batchNumber,
        uint256 _mfgDate
    ) external onlyAdmin {
        require(!products[_productId].isRegistered, "AuthChain: Product ID already exists");
        require(bytes(_productId).length > 0, "AuthChain: Invalid Product ID");

        products[_productId] = Product({
            productId: _productId,
            brandName: _brandName,
            productName: _productName,
            batchNumber: _batchNumber,
            manufacturingDate: _mfgDate,
            scanCount: 0,
            isRegistered: true
        });

        emit ProductRegistered(_productId, _brandName, _productName);
    }

    /**
     * @notice Consumer scans QR code and verifies authenticity on Blockchain
     */
    function verifyProduct(string memory _productId) external returns (
        bool isAuthentic,
        string memory brandName,
        string memory productName,
        string memory batchNumber,
        uint256 manufacturingDate,
        uint256 totalScans
    ) {
        if (!products[_productId].isRegistered) {
            // Fake or unregistered product
            return (false, "", "", "", 0, 0);
        }

        // Increment scan count to track duplicate/cloned QR codes
        products[_productId].scanCount += 1;
        
        Product memory p = products[_productId];
        
        emit ProductScanned(_productId, p.scanCount);

        return (
            true,
            p.brandName,
            p.productName,
            p.batchNumber,
            p.manufacturingDate,
            p.scanCount
        );
    }

    /**
     * @notice Read-only check (doesn't trigger transaction gas)
     */
    function getProductInfo(string memory _productId) external view returns (Product memory) {
        return products[_productId];
    }
}