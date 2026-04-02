import { TrendingUp, TrendingDown, Users, Award } from "lucide-react";
import { Card, StatCard } from "../../components/Card";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const enrollmentData = [
  { month: "Jan", students: 2650 },
  { month: "Feb", students: 2700 },
  { month: "Mar", students: 2750 },
  { month: "Apr", students: 2847 },
  { month: "May", students: 2900 },
  { month: "Jun", students: 2950 },
];

const performanceData = [
  { grade: "A+", count: 450 },
  { grade: "A", count: 620 },
  { grade: "B+", count: 540 },
  { grade: "B", count: 480 },
  { grade: "C+", count: 320 },
  { grade: "C", count: 280 },
  { grade: "D", count: 157 },
];

const departmentPerformance = [
  { name: "CS", value: 450, color: "#1E3A8A" },
  { name: "ECE", value: 320, color: "#6366F1" },
  { name: "ME", value: 280, color: "#8B5CF6" },
  { name: "Civil", value: 200, color: "#A855F7" },
  { name: "IT", value: 390, color: "#10B981" },
];

const attendanceTrend = [
  { week: "Week 1", rate: 88 },
  { week: "Week 2", rate: 90 },
  { week: "Week 3", rate: 87 },
  { week: "Week 4", rate: 92 },
  { week: "Week 5", rate: 91 },
  { week: "Week 6", rate: 93 },
];

export function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Comprehensive insights and performance metrics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Avg Attendance"
          value="91.2%"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: "+3.2%", positive: true }}
          color="success"
        />
        <StatCard
          title="Avg Performance"
          value="78.5%"
          icon={<Award className="w-6 h-6" />}
          trend={{ value: "+1.8%", positive: true }}
          color="primary"
        />
        <StatCard
          title="Active Students"
          value="2,847"
          icon={<Users className="w-6 h-6" />}
          trend={{ value: "+97", positive: true }}
          color="info"
        />
        <StatCard
          title="Drop Rate"
          value="2.3%"
          icon={<TrendingDown className="w-6 h-6" />}
          trend={{ value: "-0.5%", positive: true }}
          color="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Student Enrollment Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="students"
                stroke="#1E3A8A"
                fill="#1E3A8A"
                fillOpacity={0.2}
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Grade Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="grade" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Bar dataKey="count" fill="#6366F1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Department-wise Students
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentPerformance}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
                label
              >
                {departmentPerformance.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {departmentPerformance.map((dept) => (
              <div key={dept.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: dept.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {dept.name}: {dept.value}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Weekly Attendance Rate
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" stroke="#6B7280" />
              <YAxis stroke="#6B7280" domain={[80, 100]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="#10B981"
                strokeWidth={3}
                dot={{ fill: "#10B981", r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Quick Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-[#10B981]/10 rounded-lg border border-[#10B981]/20">
            <p className="text-sm text-muted-foreground mb-1">Top Performing Dept</p>
            <p className="text-xl font-semibold text-foreground">Computer Science</p>
            <p className="text-sm text-[#10B981] mt-1">Avg GPA: 8.5</p>
          </div>
          <div className="p-4 bg-[#6366F1]/10 rounded-lg border border-[#6366F1]/20">
            <p className="text-sm text-muted-foreground mb-1">Best Attendance</p>
            <p className="text-xl font-semibold text-foreground">Electronics</p>
            <p className="text-sm text-[#6366F1] mt-1">Rate: 94.5%</p>
          </div>
          <div className="p-4 bg-[#F59E0B]/10 rounded-lg border border-[#F59E0B]/20">
            <p className="text-sm text-muted-foreground mb-1">Needs Attention</p>
            <p className="text-xl font-semibold text-foreground">Civil Engineering</p>
            <p className="text-sm text-[#F59E0B] mt-1">Attendance: 82%</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
