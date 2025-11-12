export default function GuestList({ guests, selectGuest }) {
  return (
    <ul>
      {guests.map((guest) => (
        <li
          key={guest.id}
          className="guest-item"
          onClick={() => selectGuest(guest)}
        >
          {guest.name} — {guest.email}
        </li>
      ))}
    </ul>
  );
}
