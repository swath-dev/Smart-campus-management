import { Calendar, BookOpen, TrendingUp, Bell } from "lucide-react";
import { Card, StatCard } from "../../components/Card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const attendanceData = [
  { month: "Jan", rate: 90 },
  { month: "Feb", rate: 88 },
  { month: "Mar", rate: 92 },
  { month: "Apr", rate: 95 },
  { month: "May", rate: 93 },
];

const todayClasses = [
  { time: "9:00 AM", subject: "Data Structures", room: "Lab-A", faculty: "Dr. Smith" },
  { time: "11:00 AM", subject: "DBMS", room: "Room-12", faculty: "Dr. Johnson" },
  { time: "2:00 PM", subject: "Web Development", room: "Lab-C", faculty: "Dr. Brown" },
];

const notifications = [
  { title: "Assignment Due Tomorrow", text: "Web Development Project", time: "2h ago" },
  { title: "New Announcement", text: "Mid-term exam schedule released", time: "5h ago" },
  { title: "Attendance Alert", text: "Your attendance is below 85%", time: "1d ago" },
];

export function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Student Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back, John! Here's your overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Attendance"
          value="92.5%"
          icon={<Calendar className="w-6 h-6" />}
          trend={{ value: "+2.5%", positive: true }}
          color="success"
        />
        <StatCard
          title="Current GPA"
          value="8.5"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: "+0.3", positive: true }}
          color="primary"
        />
        <StatCard
          title="Classes Today"
          value="3"
          icon={<BookOpen className="w-6 h-6" />}
          color="info"
        />
        <StatCard
          title="Pending Tasks"
          value="5"
          icon={<Bell className="w-6 h-6" />}
          color="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <h3 className="text-lg font-semibold text-foreground mb-4">Attendance Progress</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" domain={[80, 100]} />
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
        </div>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">Today's Classes</h3>
          <div className="space-y-3">
            {todayClasses.map((cls, idx) => (
              <div key={idx} className="p-3 bg-muted rounded-lg hover:bg-accent transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium text-foreground">{cls.subject}</p>
                  <span className="text-xs bg-primary text-white px-2 py-1 rounded">{cls.time}</span>
                </div>
                <p className="text-xs text-muted-foreground">{cls.faculty} • {cls.room}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">Performance Overview</h3>
          <div className="space-y-4">
            {[
              { subject: "Data Structures", score: 85, color: "#1E3A8A" },
              { subject: "DBMS", score: 90, color: "#6366F1" },
              { subject: "Operating Systems", score: 78, color: "#8B5CF6" },
              { subject: "Web Development", score: 92, color: "#10B981" },
            ].map((item) => (
              <div key={item.subject}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-foreground">{item.subject}</span>
                  <span className="text-sm font-medium text-foreground">{item.score}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${item.score}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">Recent Notifications</h3>
          <div className="space-y-3">
            {notifications.map((notif, idx) => (
              <div key={idx} className="p-3 bg-muted rounded-lg">
                <p className="font-medium text-foreground text-sm">{notif.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{notif.text}</p>
                <p className="text-xs text-muted-foreground mt-2">{notif.time}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
