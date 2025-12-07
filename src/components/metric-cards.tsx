import { MetricCardProps } from "@/types/all-types";

export const MetricCard: React.FC<MetricCardProps> = ({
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
