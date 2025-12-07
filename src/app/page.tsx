"use client";
import React, { useState, useMemo, useEffect } from "react";
import type { PieLabelRenderProps } from "recharts";
// Assuming recharts and lucide-react are available in the environment
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  AlertTriangle,
  MessageSquare,
  ThumbsUp,
  Activity,
  Menu,
  X,
  Eye,
} from "lucide-react";
import { useReportStore } from "@/stores/use-report-store";

// --- TypeScript Interfaces ---

type Sentiment = "Threat" | "Neutral" | "Positive";

interface MetricData {
  threats: number;
  neutral: number;
  positive: number;
}

interface ChartEntry {
  name: string;
  value: number;
  color: string;
  icon: React.ComponentType<any>;
}

interface SentimentClasses {
  bg: string;
  text: string;
  dot: string;
  icon: React.ComponentType<any>;
}

interface MetricCardProps {
  title: string;
  count: number;
  icon: React.ComponentType<any>;
  colorClass: {
    bg: string;
    text: string;
  };
}

interface Message {
  id: number;
  content: string;
  sentiment: Sentiment;
  timestamp: string;
}

interface MessageItemProps extends Message {}

// --- Mock Data (Typed) ---

const METRICS_DATA: MetricData = {
  threats: 345,
  neutral: 1200,
  positive: 855,
};

const CHART_DATA = [
  {
    name: "Threats",
    value: METRICS_DATA.threats,
    color: "hsl(0, 70%, 50%)",
    icon: AlertTriangle,
  },
  {
    name: "Neutral",
    value: METRICS_DATA.neutral,
    color: "hsl(40, 40%, 60%)",
    icon: MessageSquare,
  },
  {
    name: "Positive",
    value: METRICS_DATA.positive,
    color: "hsl(140, 60%, 50%)",
    icon: ThumbsUp,
  },
];

const RECENT_MESSAGES: Message[] = [
  {
    id: 1,
    content: "Great progress on the project, team!",
    sentiment: "Positive",
    timestamp: "2 minutes ago",
  },
  {
    id: 2,
    content: "I heard the security system is down.",
    sentiment: "Threat",
    timestamp: "5 minutes ago",
  },
  {
    id: 3,
    content: "Just checking in on the status.",
    sentiment: "Neutral",
    timestamp: "10 minutes ago",
  },
  {
    id: 4,
    content: "This is unacceptable behavior and will be reported.",
    sentiment: "Threat",
    timestamp: "15 minutes ago",
  },
  {
    id: 5,
    content: "Looks like we hit the Q3 target, well done!",
    sentiment: "Positive",
    timestamp: "25 minutes ago",
  },
  {
    id: 6,
    content: "Can someone review this document?",
    sentiment: "Neutral",
    timestamp: "35 minutes ago",
  },
];

// --- Utility Components ---

const getSentimentClasses = (sentiment: Sentiment): SentimentClasses => {
  switch (sentiment) {
    case "Threat":
      return {
        bg: "bg-red-900/50 border-red-700/50",
        text: "text-red-400",
        dot: "bg-red-500",
        icon: AlertTriangle,
      };
    case "Neutral":
      return {
        bg: "bg-gray-800/50 border-gray-700/50",
        text: "text-gray-400",
        dot: "bg-gray-500",
        icon: MessageSquare,
      };
    case "Positive":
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

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  count,
  icon: Icon,
  colorClass,
}) => (
  <div
    className={`p-6 rounded-xl shadow-2xl border ${colorClass.bg} transition duration-300 hover:scale-[1.02]`}
  >
    <div className="flex justify-between items-start">
      <div className="text-sm font-semibold uppercase tracking-wider text-gray-400">
        {title}
      </div>
      <Icon className={`w-6 h-6 ${colorClass.text}`} />
    </div>
    <div className={`mt-4 text-4xl font-bold ${colorClass.text}`}>
      {count.toLocaleString()}
    </div>
    <div className="mt-1 text-sm text-gray-500">Total messages</div>
  </div>
);

const MessageItem: React.FC<MessageItemProps> = ({
  content,
  sentiment,
  timestamp,
}) => {
  const classes: SentimentClasses = getSentimentClasses(sentiment);
  const Icon = classes.icon;

  return (
    <div className="flex items-start space-x-4 p-4 border-b border-gray-700/50 last:border-b-0 hover:bg-gray-800/50 transition duration-150 rounded-lg">
      <Icon className={`w-5 h-5 mt-1 flex-shrink-0 ${classes.text}`} />
      <div className="flex-grow">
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

// --- Main Dashboard Component ---

const App: React.FC = () => {
  const report = useReportStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const totalMessages: number = useMemo(
    () => METRICS_DATA.threats + METRICS_DATA.neutral + METRICS_DATA.positive,
    []
  );
  useEffect(() => {
    report.fetchReports();
    report.fetchMessages(1);
  }, []);
  // Custom label for Pie Chart
  // We use PieLabelRenderProps from recharts for type safety
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: PieLabelRenderProps) => {
    if (
      cx === undefined ||
      cy === undefined ||
      innerRadius === undefined ||
      outerRadius === undefined ||
      percent === undefined
    ) {
      return null;
    }

    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos((-(midAngle ?? 0) * Math.PI) / 180);
    const y = cy + radius * Math.sin((-(midAngle ?? 0) * Math.PI) / 180);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="font-bold text-lg"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      {/* Header/Nav */}
      <header className="sticky top-0 z-10 bg-gray-900 border-b border-gray-800 shadow-lg p-4 md:p-6">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <Eye className="w-8 h-8 text-cyan-400" />
            <h1 className="text-2xl font-extrabold tracking-tight text-white">
              Crocodile Eyes
            </h1>
          </div>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:bg-gray-800 transition duration-150"
          >
            {isSidebarOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
          <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-cyan-400 transition">
              Overview
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Threats Log
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Settings
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Mobile Sidebar (optional, left out for brevity in single-file) */}

        {/* Dashboard Grid */}
        <main className="mt-4">
          <h2 className="text-3xl font-semibold mb-6 text-white border-b border-gray-800 pb-2">
            Real-time Sentiment Analysis
          </h2>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <MetricCard
              title="Threat Messages"
              count={METRICS_DATA.threats}
              icon={AlertTriangle}
              colorClass={{
                bg: "bg-red-900/30 border-red-600",
                text: "text-red-400",
              }}
            />
            <MetricCard
              title="Neutral Messages"
              count={METRICS_DATA.neutral}
              icon={MessageSquare}
              colorClass={{
                bg: "bg-yellow-900/30 border-yellow-600",
                text: "text-yellow-400",
              }}
            />
            <MetricCard
              title="Positive Messages"
              count={METRICS_DATA.positive}
              icon={ThumbsUp}
              colorClass={{
                bg: "bg-green-900/30 border-green-600",
                text: "text-green-400",
              }}
            />
          </div>

          {/* Charts and Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sentiment Distribution Chart */}
            <div className="lg:col-span-2 bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700/50">
              <h3 className="text-xl font-semibold mb-6 text-white">
                Sentiment Distribution (Total: {totalMessages.toLocaleString()})
              </h3>
              <div className="h-96 w-full flex justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={CHART_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={140}
                      fill="#8884d8"
                      dataKey="value"
                      labelLine={false}
                      label={renderCustomizedLabel}
                    >
                      {CHART_DATA.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          stroke={entry.color}
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          // The payload structure is defined by recharts, accessing the data object
                          const data = payload[0].payload as ChartEntry;
                          return (
                            <div className="bg-gray-900 p-3 rounded-lg shadow-lg border border-gray-700 text-gray-100">
                              <p className="font-bold">{data.name}</p>
                              <p className="text-sm">
                                Count: {data.value.toLocaleString()}
                              </p>
                              <p className="text-xs text-gray-400">
                                % of Total:{" "}
                                {((data.value / totalMessages) * 100).toFixed(
                                  1
                                )}
                                %
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend
                      layout="horizontal"
                      verticalAlign="bottom"
                      align="center"
                      height={36}
                      wrapperStyle={{ color: "#E5E7EB", paddingBottom: "1rem" }}
                      iconType="circle"
                      formatter={(value: string) => (
                        <span className="text-gray-300">{value}</span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Messages Feed */}
            <div className="lg:col-span-1 bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700/50">
              <h3 className="text-xl font-semibold mb-6 text-white flex items-center">
                <Activity className="w-5 h-5 mr-2 text-cyan-400" />
                Recent Activity Feed
              </h3>
              <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
                {RECENT_MESSAGES.map((message) => (
                  <MessageItem key={message.id} {...message} />
                ))}
              </div>
              <style>{`
                /* Custom scrollbar styling for a modern look */
                .custom-scrollbar::-webkit-scrollbar {
                  width: 8px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                  background: #1f2937; /* Gray-800 */
                  border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                  background: #374151; /* Gray-700 */
                  border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                  background: #4b5563; /* Gray-600 */
                }
              `}</style>
              <button className="mt-6 w-full py-3 bg-cyan-600 text-white font-semibold rounded-lg shadow-md hover:bg-cyan-700 transition duration-150 transform hover:scale-[1.01]">
                View Full Log
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
