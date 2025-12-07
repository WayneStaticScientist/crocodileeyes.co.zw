export type Sentiment = "negative" | "neutral" | "positive";
export interface MetricData {
  threats: number;
  neutral: number;
  positive: number;
}
export interface ChartEntry {
  name: string;
  value: number;
  color: string;
  icon: React.ComponentType<any>;
}
export interface SentimentClasses {
  bg: string;
  text: string;
  dot: string;
  icon: React.ComponentType<any>;
}
export interface MetricCardProps {
  title: string;
  count: number;
  icon: React.ComponentType<any>;
  colorClass: {
    bg: string;
    text: string;
  };
}
export interface Message {
  id: number;
  content: string;
  sentiment: Sentiment;
  timestamp: string;
}
export interface MessageItemProps extends Message {}
