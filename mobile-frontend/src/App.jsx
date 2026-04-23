import React, { useState } from "react";
import BarcodeScannerComponent from "react-qr-barcode-scanner";
import axios from "axios";

export default function App() {
  const [scanned, setScanned] = useState(false);
  const [data, setData] = useState("Not Found");

  const userId = "user-123";

  const handleUpdate = async (err, result) => {
  if (err) return;

  if (result && !scanned) {
    setScanned(true); // ✅ lock immediately

    const text =
      result?.text ||
      result?.getText?.() ||
      JSON.stringify(result);

    setData(text);

    let qrData;

    try {
      qrData = JSON.parse(text);
    } catch {
      console.console.log();
      ("❌ QR not valid JSON");
      setScanned(false);
      return;
    }

    try {
      await axios.post("http://localhost:4000/qr/verify", {
        sessionId: qrData.sessionId,
        deviceId: qrData.deviceId,
        userId
      });

      console.log("✅ Success: QR Verified!");
    } catch (error) {
      console.error(error);
      console.log("❌ Backend error (maybe already used QR)");
    }

    // ⛔ IMPORTANT: delay reset longer
    setTimeout(() => setScanned(false), 5000);
  }
};

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>QR Scanner (Web)</h2>

      <div style={{ width: "100%", maxWidth: "400px", margin: "0 auto" }}>
        <BarcodeScannerComponent
          width="100%"
          height={300}
          onUpdate={handleUpdate}
          videoConstraints={{
            facingMode: "environment"
          }}
        />
      </div>

      <p style={{ marginTop: "20px" }}>
        <strong>Last Scanned:</strong> {data}
      </p>

      {scanned && <p style={{ color: "green" }}>Processing scan...</p>}
    </div>
  );
}