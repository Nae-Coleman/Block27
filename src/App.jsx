import { useState, useEffect } from "react";
import GuestList from "./GuestList";
import GuestDetails from "./GuestDetails";
import "./index.css";

const API_BASE =
  "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2510-ftb-et-web-ft";

export default function App() {
  const [guests, setGuests] = useState([]);
  const [selectedGuest, setSelectedGuest] = useState(null);

  // fetch all guests on mount
  useEffect(() => {
    async function fetchGuests() {
      try {
        const res = await fetch(`${API_BASE}/guests`);
        const json = await res.json();
        if (json.success) {
          setGuests(json.data);
        } else {
          console.error("API error fetching guests:", json.error);
        }
      } catch (err) {
        console.error("Network error:", err);
      }
    }
    fetchGuests();
  }, []);

  // fetch a single guest when one is selected
  useEffect(() => {
    if (!selectedGuest) return;

    async function fetchGuestDetails() {
      try {
        const res = await fetch(`${API_BASE}/guests/${selectedGuest.id}`);
        const json = await res.json();
        if (json.success) {
          setSelectedGuest(json.data);
        } else {
          console.error("API error fetching guest details:", json.error);
        }
      } catch (err) {
        console.error("Network error:", err);
      }
    }
    fetchGuestDetails();
  }, [selectedGuest?.id]);

  return (
    <div>
      <h1>Fullstack Convention Center Guests</h1>
      {selectedGuest ? (
        <GuestDetails
          guest={selectedGuest}
          goBack={() => setSelectedGuest(null)}
        />
      ) : (
        <>
          <p>Please select a guest to see more details.</p>
          <GuestList guests={guests} selectGuest={setSelectedGuest} />
        </>
      )}
    </div>
  );
}
