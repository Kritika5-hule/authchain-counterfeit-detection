import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

interface ProductQRModalProps {
  productId: string;
  productName: string;
  onClose: () => void;
}

export const ProductQRModal: React.FC<ProductQRModalProps> = ({ productId, productName, onClose }) => {
  const downloadQR = () => {
    const svg = document.getElementById("product-qr-svg");
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngFile;
      downloadLink.download = `${productId}-QR.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-2xl">
        <h3 className="text-xl font-bold text-gray-800 mb-1">Product Registered!</h3>
        <p className="text-sm text-gray-500 mb-4">{productName} (ID: {productId})</p>
        
        <div className="p-4 bg-gray-50 rounded-xl inline-block mb-4 border border-gray-200">
          <QRCodeSVG id="product-qr-svg" value={productId} size={200} level="H" />
        </div>

        <div className="flex gap-3">
          <button 
            onClick={downloadQR}
            className="flex-1 bg-green-600 text-white py-2.5 px-4 rounded-xl font-medium hover:bg-green-700 transition"
          >
            Download QR
          </button>
          <button 
            onClick={onClose}
            className="flex-1 bg-gray-200 text-gray-700 py-2.5 px-4 rounded-xl font-medium hover:bg-gray-300 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};