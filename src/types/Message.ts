/**
 * Represent a message in the system
 */
export interface Message {
  id: number;
  username: string;
  message: string;
  uid: string;
  created_at?: Date;
}
