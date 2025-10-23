/**
 * Represents getMessages() method request
 * */
export interface getMessagesRequest {
  offset: number;
  limit: number;
}
/**
 * Represents postMessage() method request
 * */
export interface postMessageRequest {
  username?: string;
  message: string;
  uid: string;
}
