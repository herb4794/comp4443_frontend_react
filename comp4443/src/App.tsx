import { useState, useEffect } from "react"
import type { ApiResponse, bookingT } from "./content/typeContent"
import { fetchJson } from "./controller/controller"

function App() {

  const [data, setData] = useState<bookingT[]>([])

  const loadBookings = async () => {

    const result = await fetchJson<ApiResponse<bookingT[]>>("/api/comp4442/booking")
    setData(result.data)
    console.log(result.data)

  }

  useEffect(() => {

    loadBookings()

  }, [])

  const handleSubmit = async (e: any) => {

    e.preventDefault()

    const form = new FormData(e.target)

    const booking = {

      guestName: form.get("name"),
      roomId: form.get("room"),
      checkIn: form.get("checkin"),
      checkOut: form.get("checkout")

    }

    await fetch("/api/comp4442/booking", {

      method: "POST",

      headers: {

        "Content-Type": "application/json"

      },

      body: JSON.stringify(booking)

    })

    e.target.reset()

    loadBookings()

  }

  return (

    <div>

      <h1>Room Booking System</h1>

      <form onSubmit={handleSubmit}>

        <div>
          Name
          <input name="name" required />
        </div>

        <div>
          Room
          <input name="room" required />
        </div>

        <div>
          Check In
          <input type="date" name="checkin" required />
        </div>

        <div>
          Check Out
          <input type="date" name="checkout" required />
        </div>

        <button type="submit">Book</button>

      </form>

      <h2>Bookings</h2>

      {data?.map((b: bookingT) => (

        <div key={b.id}>

          {b?.guest_name} | Room {b?.room_id} | {b?.check_in} → {b?.check_out}

        </div>

      ))}

    </div>

  )

}

export default App
