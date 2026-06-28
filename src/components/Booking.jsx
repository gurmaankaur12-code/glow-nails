import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useState } from "react";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    service: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await addDoc(collection(db, "bookings"), {
      ...formData,
      createdAt: new Date()
    });

    alert("Booking Saved in Firebase 💖");

    setFormData({
      name: "",
      phone: "",
      date: "",
      time: "",
      service: ""
    });

  } catch (error) {
    console.log(error);
    alert("Error saving booking");
  }
};

  return (
    <section className="booking container">
      <h2>Book Appointment</h2>

      <form className="booking-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
        />

        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
        >
          <option value="">Choose Service</option>
          <option value="Gel Nails">Gel Nails</option>
          <option value="Acrylic Nails">Acrylic Nails</option>
          <option value="Nail Art">Nail Art</option>
        </select>

        <button className="btn" type="submit">
          Book Now
        </button>
      </form>
    </section>
  );
}

export default Booking;