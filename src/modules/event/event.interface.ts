export interface IEvent {
  id: number;
  title: string;
  description: string;
  location: string;
  event_date: string | Date;
  price: string; // PostgreSQL NUMERIC returns as string e.g. "1500.00"
  total_seats: number;
  available_seats: number;
  organizer_id: number;
  created_at: Date;
  updated_at: Date;
}

export interface ICreateEventPayload {
  title: string;
  description: string;
  location: string;
  event_date: string;
  price: number;
  total_seats: number;
}

export interface IUpdateEventPayload {
  title?: string;
  description?: string;
  location?: string;  
  event_date?: string;
  price?: number;
  total_seats?: number;
}