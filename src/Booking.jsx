function Booking() {
  return (
    <section className="booking container">
      <h2>Book Appointment</h2>

      <form className="booking-form">
        <input type="text" placeholder="Your Name" />
        <input type="tel" placeholder="Phone Number" />
        <input type="date" />
        <input type="time" />

        <select>
          <option>Choose Service</option>
          <option>Gel Nails</option>
          <option>Acrylic Nails</option>
          <option>Nail Art</option>
        </select>

        <button className="btn">Book Now</button>
      </form>
    </section>
  );
}

export default Booking;