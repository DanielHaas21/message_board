import {
  MessageApiErrorResponse,
  MessageApiResponse,
} from "../types/MessageApiResponse";
import type { postMessageRequest } from "../types/MessageRequest";

/**
 * Posts a new message into the system
 */
async function postMessage({
  username,
  message,
  uid,
}: postMessageRequest): Promise<void> {
  try {
    const response = await fetch(import.meta.env.VITE_API_URL + "postMessage", {
      method: "POST",
      body: JSON.stringify({ user: username, message, uid }),
    });

    const data: MessageApiResponse | MessageApiErrorResponse =
      await response.json();

    if (response.ok && "data" in data) {
    } else {
      const errorMessage = Object.values(data)[0] || "Unknown error";
      throw new Error(`Failed to retrieve messages: ${errorMessage}`);
    }
  } catch (error) {
    throw new Error(
      `Error occurred while retrieving messages: ${
        error instanceof Error ? error.message : "Unknown error"
      }`
    );
  }
}

export default postMessage;
