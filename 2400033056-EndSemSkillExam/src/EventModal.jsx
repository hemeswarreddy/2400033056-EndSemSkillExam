import React from "react";

export default function EventModal({ event, closeModal }) {
  return (
    <div style={styles.background}>
      <div style={styles.modalBox}>
        <h2>{event.title}</h2>
        <p>{event.description}</p>

        <button onClick={closeModal} style={styles.button}>
          Close
        </button>
      </div>
    </div>
  );
}

const styles = {
  background: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  modalBox: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "8px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
    color: "red"
  },
  button: {
    marginTop: "15px",
    padding: "8px 16px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer"
  }
};
