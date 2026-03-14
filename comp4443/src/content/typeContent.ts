export type ContextTypes = {
  comp4443: string
  myName: { name: string, age: number }
}

export type servletResponse = {
  slt: string
  name: string
  age: string
  gender: string
  cities: string[]
}

export type bookingT = {
  id: number
  guest_name: string
  room_id: string
  check_in: string
  check_out: string
}

export type ApiResponse<T> = {
  data: T
  message: string
  status: number
}
