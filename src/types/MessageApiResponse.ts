import { Message } from "./Message";

/**
 * API response if there are no errors
 */
export interface MessageApiResponse {
  info: object; // Contains info we dont need, so its typed as a generic object,
  data: Message[];
}

/**
 * API if there is an error key is the code and value is the message
 */
export type MessageApiErrorResponse = Record<string, string>;
