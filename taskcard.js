import React, { useState } from "react";

function TaskCard() {
  const [priority, setPriority] = useState("LOW");

  return (
    <div
      style={{
        padding: "20px",
        width: "300px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        backgroundColor: priority === "URGENT" ? "red" : "white",
        color: priority === "URGENT" ? "white" : "black",
      }}
    >
      <h3>Complete Assignment</h3>
      <p>Finish SAC-7 challenge</p>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="LOW">LOW</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="URGENT">URGENT</option>
      </select>
    </div>
  );
}

export default TaskCard;