function BookingForm() {

  const submit = async (e: any) => {
    e.preventDefault()

    const form = new FormData(e.target)

    const data = {
      roomId: form.get("room"),
      guestName: form.get("name"),
      checkIn: form.get("checkin"),
      checkOut: form.get("checkout")
    }

    await fetch("/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
  }

  return (
    <form onSubmit={submit}>

      Name
      <input name="name" />

      Room
      <input name="room" />

      Check In
      <input type="date" name="checkin" />

      Check Out
      <input type="date" name="checkout" />

      <button>Book</button>

    </form>
  )
}

export default BookingForm
