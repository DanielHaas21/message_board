import clsx from "clsx";
import type { Message as MessageType } from "../types/Message";

export interface MessageProps extends MessageType {
  localUid: string;
}

export const Message: React.FC<MessageProps> = ({ localUid, ...message }) => {
  // determines if the message is on the right (mine) or left (others)
  const isMine = message.uid === localUid;

  return (
    <div
      key={message.id}
      className={clsx("flex", isMine ? "justify-end" : "justify-start")}
    >
      {/* Message body */}
      <div className="relative">
        <div
          className={clsx(
            "rounded-md px-3 py-2 max-w-xs break-words",
            isMine ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-900"
          )}
        >
          <span className="block text-xs font-semibold mb-1">
            {message.username}
          </span>
          {message.message}
        </div>

        {/* Polygon Tail */}
        <div
          className={clsx(
            "absolute bottom-0 w-3 h-3 overflow-hidden",
            isMine ? "-right-2" : "-left-2"
          )}
        >
          <div
            className={clsx(
              "w-full h-full",
              isMine ? "bg-blue-500" : "bg-gray-200"
            )}
            style={{
              clipPath: isMine
                ? "polygon(0 0, 100% 100%, 0 100%)"
                : "polygon(100% 0, 100% 100%, 0 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

Message.displayName = "Message";
