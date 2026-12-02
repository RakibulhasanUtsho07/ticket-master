export interface IBooking {
  id: number;
  event_id: number;
  user_id: number;
  tickets_booked: number;
  total_price: string; 
  status: " pending" | "confirmed" | "cancelled";
  created_at: Date;
  updated_at: Date;
}

export interface ICreateBookingPayload {
    event_id: number;
    tickets_booked: number;
}
