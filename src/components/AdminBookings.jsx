import { useState, useEffect } from "react";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(data);
  }, []);

  return (
    <section className="container">
      <h2>All Bookings 📋</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookings.map((item, index) => (
          <div key={index} className="card">
            <h3>{item.name}</h3>
            <p>📞 {item.phone}</p>
            <p>📅 {item.date}</p>
            <p>⏰ {item.time}</p>
            <p>💅 {item.service}</p>
          </div>
        ))
      )}
    </section>
    

  );
}

export default AdminBookings;