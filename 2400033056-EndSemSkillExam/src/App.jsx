import React, { useState } from 'react';

function EventModal({ event, closeModal }) {
  return (
    <div style={styles.modalBackground}>
      <div style={styles.modalBox}>
        <h2>{event.title}</h2>
        <p>{event.description}</p>
        <button onClick={closeModal}>Close</button>
      </div>
    </div>
  );
}

export default function EventPortal() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const event = {
    title: "Tech Fest 2025",
    description: "Annual technology festival with coding competition."
  };

  const openModal = () => {
    setSelectedEvent(event);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <div style={{ color: "red" }}>
      <h1>Upcoming Events</h1>

      <div style={styles.card}>
        <h3>{event.title}</h3>
        <button onClick={openModal}>View Details</button>
      </div>

      {isModalOpen && (
        <EventModal event={selectedEvent} closeModal={closeModal} />
      )}
    </div>
  );
}

const styles = {
  modalBackground: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  modalBox: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
    textAlign: "center",
    color: "red"
  },
  card: {
    padding: "10px",
    border: "1px solid #ffffffff",
    width: "200px",
    borderRadius: "5px",
    margin: "10px",
    color: "red"
  }

};
