import React, { useCallback, useState } from "react";

function EventButton({ onBook, eventName }) {
  console.log(`Rendered Button: ${eventName}`);

  return (
    <button
      onClick={onBook}
      style={{
        margin: "10px",
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer"
      }}
    >
      Book {eventName}
    </button>
  );
}

function App() {
  const [count, setCount] = useState(0);

  const bookEvent = useCallback(() => {
    console.log("Event booked successfully!");
  }, []);

  console.log("Parent Rendered");

  return (
    <div style={{ padding: "30px" }}>
      <h1>Event Booking Portal</h1>
      <p>Parent Re-render Count: {count}</p>

      <EventButton onBook={bookEvent} eventName="Music Show" />
      <EventButton onBook={bookEvent} eventName="Tech Conference" />
      <EventButton onBook={bookEvent} eventName="Art Festival" />

      <button
        onClick={() => setCount(count + 1)}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          background: "#444",
          color: "white",
          border: "none",
          borderRadius: "5px"
        }}
      >
        Re-render Parent
      </button>
    </div>
  );
}

export default App;
