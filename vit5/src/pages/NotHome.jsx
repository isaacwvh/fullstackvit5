import React, { useEffect, useState } from "react";

export default function NotHome() {
  const [count, setCount] = useState(0);
  const [passedFive, setPassedFive] = useState(false);

  useEffect(() => {
    if (count < 0) {
      setCount(0);
      return; 
    }
    setPassedFive(count > 5);
  }, [count]);

  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: "24px",
      }}
    >
      <div>
        <h1 style={{ margin: 0 }}>Not Home Page</h1>

        <p style={{ fontSize: 34, fontWeight: 700, margin: "10px 0" }}>
          Counter: <span>{count}</span>
        </p>

        {passedFive && (
          <p style={{ fontSize: 22, fontWeight: 700, margin: "8px 0 16px" }}>
            You passed 5!
          </p>
        )}

        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          <button onClick={() => setCount((c) => c + 1)}>Increase</button>
          <button onClick={() => setCount((c) => c - 1)}>Decrease</button>
        </div>
      </div>
    </main>
  );
}
