const React = require("react");
const  { useEffect, useState } = require("react");
const { socket } = require("./socket");

const deviceId = "web-device-001";

 function App() {
  const [qr, setQr] = useState(null);
  const [status, setStatus] = useState("Connecting...");

  useEffect(() => {
    socket.on("connect", () => {
      setStatus("Connected");

      socket.emit("web-sync", [
        "generate-qr",
        {
          deviceId,
          resourceId: "react-web"
        }
      ]);
    });

    socket.on("web-sync", ([event, payload]) => {
      console.log("Event:", event, payload);

      if (event === "qr-code-generated") {
        setQr(payload.QRCode);
        setStatus("Scan QR with mobile app");
      }

      if (event === "qr-code-verified") {
        setStatus("✅ Login Successful!");
        console.log("TOKEN:", payload.token);
      }
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div style={styles.container}>
      <h1>QR Login System</h1>

      <p>{status}</p>

      {qr && (
        <img
          src={qr}
          alt="QR Code"
          style={{ width: 250, height: 250 }}
        />
      )}
    </div>
  );
}
module.exports = App;

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial"
  }
};