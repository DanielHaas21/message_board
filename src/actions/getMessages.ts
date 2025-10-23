import type { Message } from "../types/Message";
import { MessageApiErrorResponse, MessageApiResponse } from "../types/MessageApiResponse";
import type { getMessagesRequest } from "../types/MessageRequest";

/**
 * Fetches messages from db by limit and offset, ordered by creation time descending.
 */
async function getMessages({
  offset,
  limit,
}: getMessagesRequest): Promise<Message[]> {
  try {
    const response = await fetch(import.meta.env.VITE_API_URL + "getMessages", {
      method: "POST",
      body: JSON.stringify({ offset, limit }),
    });

    const data: MessageApiResponse | MessageApiErrorResponse =
      await response.json();

    if (response.ok && "data" in data) {
      return data.data as Message[];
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

export default getMessages;
