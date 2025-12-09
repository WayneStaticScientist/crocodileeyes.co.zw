"use client";
import {
  MessageItemProps,
  Sentiment,
  SentimentClasses,
} from "@/types/all-types";
import { AlertTriangle, MessageSquare, ThumbsUp } from "lucide-react";

export const MessageItem: React.FC<MessageItemProps> = ({
  content,
  sentiment,
  timestamp,
  link,
}) => {
  const classes: SentimentClasses = getSentimentClasses(sentiment);
  const Icon = classes.icon;

  return (
    <div
      onClick={() => {
        window.location.href = link;
      }}
      className="flex cursor-pointer items-start space-x-4 p-4 border-b border-gray-700/50 last:border-b-0 hover:bg-gray-800/50 transition duration-150 rounded-lg"
    >
      <Icon className={`w-5 h-5 mt-1 shrink-0 ${classes.text}`} />
      <div className="grow">
        <p className="text-gray-200 text-sm truncate">{content}</p>
        <div className="flex justify-between items-center mt-1">
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${classes.bg} ${classes.text} border`}
          >
            {sentiment}
          </span>
          <span className="text-xs text-gray-500">{timestamp}</span>
        </div>
      </div>
    </div>
  );
};

const getSentimentClasses = (sentiment: Sentiment): SentimentClasses => {
  switch (sentiment) {
    case "negative":
      return {
        bg: "bg-red-900/50 border-red-700/50",
        text: "text-red-400",
        dot: "bg-red-500",
        icon: AlertTriangle,
      };
    case "neutral":
      return {
        bg: "bg-gray-800/50 border-gray-700/50",
        text: "text-gray-400",
        dot: "bg-gray-500",
        icon: MessageSquare,
      };
    case "positive":
      return {
        bg: "bg-green-900/50 border-green-700/50",
        text: "text-green-400",
        dot: "bg-green-500",
        icon: ThumbsUp,
      };
    default:
      // Fallback for unexpected sentiment values
      return {
        bg: "bg-gray-700/50 border-gray-600/50",
        text: "text-gray-300",
        dot: "bg-gray-400",
        icon: MessageSquare,
      };
  }
};
