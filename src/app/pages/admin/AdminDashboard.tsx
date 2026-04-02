import { Users, GraduationCap, Calendar, AlertTriangle } from "lucide-react";
import { StatCard, Card } from "../../components/Card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const attendanceData = [
  { month: "Jan", rate: 92 },
  { month: "Feb", rate: 88 },
  { month: "Mar", rate: 95 },
  { month: "Apr", rate: 90 },
  { month: "May", rate: 93 },
  { month: "Jun", rate: 91 },
];

const performanceData = [
  { dept: "CS", score: 85 },
  { dept: "ECE", score: 82 },
  { dept: "ME", score: 78 },
  { dept: "Civil", score: 80 },
  { dept: "IT", score: 88 },
];

const departmentData = [
  { name: "Computer Science", value: 450, color: "#1E3A8A" },
  { name: "Electronics", value: 320, color: "#6366F1" },
  { name: "Mechanical", value: 280, color: "#8B5CF6" },
  { name: "Civil", value: 200, color: "#A855F7" },
];

const recentActivities = [
  {
    title: "New student registration",
    time: "5 minutes ago",
    type: "info",
  },
  {
    title: "Attendance marked for CS-301",
    time: "15 minutes ago",
    type: "success",
  },
  {
    title: "Low attendance alert in ME-201",
    time: "1 hour ago",
    type: "warning",
  },
  {
    title: "Faculty meeting scheduled",
    time: "2 hours ago",
    type: "info",
  },
];

const upcomingClasses = [
  {
    subject: "Data Structures",
    code: "CS-301",
    time: "10:00 AM",
    faculty: "Dr. Smith",
    room: "Lab-A",
  },
  {
    subject: "Digital Electronics",
    code: "ECE-202",
    time: "11:30 AM",
    faculty: "Dr. Johnson",
    room: "Room-12",
  },
  {
    subject: "Machine Design",
    code: "ME-401",
    time: "2:00 PM",
    faculty: "Dr. Williams",
    room: "Workshop",
  },
];

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value="2,847"
          icon={<Users className="w-6 h-6" />}
          trend={{ value: "+12.5%", positive: true }}
          color="primary"
        />
        <StatCard
          title="Attendance Rate"
          value="92.3%"
          icon={<Calendar className="w-6 h-6" />}
          trend={{ value: "+2.4%", positive: true }}
          color="success"
        />
        <StatCard
          title="Classes Today"
          value="24"
          icon={<GraduationCap className="w-6 h-6" />}
          color="info"
        />
        <StatCard
          title="Active Alerts"
          value="3"
          icon={<AlertTriangle className="w-6 h-6" />}
          trend={{ value: "-5", positive: true }}
          color="warning"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Attendance Trends
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="#1E3A8A"
                strokeWidth={3}
                dot={{ fill: "#1E3A8A", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Department Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="dept" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Bar dataKey="score" fill="#6366F1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Student Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Student Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {departmentData.map((dept) => (
              <div key={dept.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: dept.color }}
                  />
                  <span className="text-sm text-muted-foreground">
                    {dept.name}
                  </span>
                </div>
                <span className="text-sm font-medium">{dept.value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activities */}
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Recent Activities
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex gap-3">
                <div
                  className={`w-2 h-2 rounded-full mt-1.5 ${
                    activity.type === "success"
                      ? "bg-[#10B981]"
                      : activity.type === "warning"
                      ? "bg-[#F59E0B]"
                      : "bg-[#3B82F6]"
                  }`}
                />
                <div className="flex-1">
                  <p className="text-sm text-foreground">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Today's Classes */}
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Upcoming Classes
          </h3>
          <div className="space-y-4">
            {upcomingClasses.map((cls, index) => (
              <div
                key={index}
                className="p-3 bg-muted rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-start justify-between mb-1">
                  <p className="font-medium text-foreground">{cls.subject}</p>
                  <span className="text-xs bg-primary text-white px-2 py-1 rounded">
                    {cls.time}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {cls.code} • {cls.faculty} • {cls.room}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
