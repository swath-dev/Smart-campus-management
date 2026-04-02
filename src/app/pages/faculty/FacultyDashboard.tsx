import { Calendar, Clock, Users, CheckCircle } from "lucide-react";
import { Card, StatCard } from "../../components/Card";
import { Button } from "../../components/Button";
import { Link } from "react-router";

const todaySchedule = [
  { time: "9:00 AM", subject: "Data Structures", code: "CS-301", section: "A", room: "Lab-A", students: 45 },
  { time: "11:00 AM", subject: "DBMS", code: "CS-302", section: "B", room: "Room-12", students: 42 },
  { time: "2:00 PM", subject: "Operating Systems", code: "CS-401", section: "A", room: "Lab-B", students: 38 },
];

const recentClasses = [
  { subject: "Data Structures", date: "Apr 1, 2026", attendance: "42/45", percentage: 93 },
  { subject: "DBMS", date: "Mar 31, 2026", attendance: "38/42", percentage: 90 },
  { subject: "Operating Systems", date: "Mar 31, 2026", attendance: "35/38", percentage: 92 },
];

export function FacultyDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Faculty Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back, Dr. Smith! Here's your schedule.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Classes Today"
          value="3"
          icon={<Calendar className="w-6 h-6" />}
          color="primary"
        />
        <StatCard
          title="Total Students"
          value="125"
          icon={<Users className="w-6 h-6" />}
          color="info"
        />
        <StatCard
          title="Avg Attendance"
          value="91.7%"
          icon={<CheckCircle className="w-6 h-6" />}
          trend={{ value: "+2.1%", positive: true }}
          color="success"
        />
        <StatCard
          title="Hours/Week"
          value="12"
          icon={<Clock className="w-6 h-6" />}
          color="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Today's Schedule</h3>
              <span className="text-sm text-muted-foreground">{new Date().toLocaleDateString()}</span>
            </div>
            <div className="space-y-4">
              {todaySchedule.map((cls, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-primary rounded-lg"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-primary text-white text-sm rounded-lg">
                          {cls.time}
                        </span>
                        <h4 className="font-semibold text-foreground">{cls.subject}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {cls.code} • Section {cls.section} • {cls.room}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Students</p>
                      <p className="text-xl font-semibold text-foreground">{cls.students}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Link to="/faculty/attendance">
                      <Button size="sm" variant="primary">Mark Attendance</Button>
                    </Link>
                    <Button size="sm" variant="outline">View Details</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link to="/faculty/attendance">
              <Button fullWidth variant="primary" icon={<CheckCircle className="w-4 h-4" />}>
                Mark Attendance
              </Button>
            </Link>
            <Link to="/faculty/timetable">
              <Button fullWidth variant="outline" icon={<Calendar className="w-4 h-4" />}>
                View Timetable
              </Button>
            </Link>
            <Link to="/faculty/students">
              <Button fullWidth variant="outline" icon={<Users className="w-4 h-4" />}>
                Student List
              </Button>
            </Link>
          </div>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-sm font-medium text-foreground mb-2">Next Class</p>
            <p className="text-xs text-muted-foreground">Data Structures</p>
            <p className="text-xs text-muted-foreground">CS-301 • Section A</p>
            <p className="text-lg font-semibold text-primary mt-2">9:00 AM</p>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Classes</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Subject</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Date</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Attendance</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Percentage</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentClasses.map((cls, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 text-sm font-medium text-foreground">{cls.subject}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{cls.date}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{cls.attendance}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 max-w-[100px] h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#10B981]"
                          style={{ width: `${cls.percentage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-foreground">{cls.percentage}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
