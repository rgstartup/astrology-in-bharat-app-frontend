/**
 * Expert Appointment / Session API Response Contracts
 *
 * Mirrors backend appointment/session DTOs used by dashboard recent-appointments
 * and recent-activity endpoints (GET /chat/sessions/appointments/*,
 * GET /call/sessions/appointments/*, GET /puja-appointments/expert).
 */

export interface ExpertAppointmentClient {
  id: number | string;
  name: string | null;
  profile_picture?: string | null;
  avatar?: string | null;
  profile_client?: {
    profile_picture?: string | null;
  } | null;
  user?: {
    name: string | null;
    profile_picture?: string | null;
    avatar?: string | null;
  } | null;
}

export interface ExpertAppointment {
  id: number | string;
  type: "chat" | "call" | "puja";
  session_type?: string | null;
  puja_name?: string | null;
  status: string;
  created_at: string;
  createdAt?: string;
  start_time?: string | null;
  client?: ExpertAppointmentClient | null;
  user?: {
    name: string | null;
    profile_picture?: string | null;
    avatar?: string | null;
    profile_client?: {
      profile_picture?: string | null;
    } | null;
  } | null;
  terminated_by?: string | null;
  terminatedBy?: string | null;
  user_image?: string | null;
  user_avatar?: string | null;
  image?: string | null;
}

export interface ExpertAppointmentsResponse {
  success: boolean;
  data: ExpertAppointment[];
  message?: string;
}
