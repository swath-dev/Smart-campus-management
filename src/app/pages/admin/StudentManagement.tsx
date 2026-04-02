import { Search, Plus, Download, Filter } from "lucide-react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";

const students = [
  { id: "CS001", name: "John Doe", dept: "Computer Science", year: "3rd", attendance: 92, gpa: 8.5, status: "Active" },
  { id: "CS002", name: "Jane Smith", dept: "Computer Science", year: "2nd", attendance: 88, gpa: 9.1, status: "Active" },
  { id: "ECE001", name: "Mike Johnson", dept: "Electronics", year: "4th", attendance: 95, gpa: 8.8, status: "Active" },
  { id: "ME001", name: "Sarah Williams", dept: "Mechanical", year: "3rd", attendance: 78, gpa: 7.2, status: "Active" },
  { id: "CS003", name: "Tom Brown", dept: "Computer Science", year: "1st", attendance: 85, gpa: 7.9, status: "Active" },
  { id: "IT001", name: "Emily Davis", dept: "Information Tech", year: "2nd", attendance: 91, gpa: 8.3, status: "Active" },
  { id: "ECE002", name: "Chris Wilson", dept: "Electronics", year: "3rd", attendance: 82, gpa: 7.6, status: "Active" },
  { id: "CS004", name: "Anna Martinez", dept: "Computer Science", year: "4th", attendance: 65, gpa: 6.8, status: "Warning" },
];

export function StudentManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Student Management</h1>
          <p className="text-muted-foreground mt-1">Manage and monitor student records</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={<Download className="w-4 h-4" />}>
            Export
          </Button>
          <Button variant="primary" icon={<Plus className="w-4 h-4" />}>
            Add Student
          </Button>
        </div>
      </div>

      <Card>
        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search students..."
              className="w-full pl-11 pr-4 py-2.5 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
            />
          </div>
          <Button variant="outline" icon={<Filter className="w-4 h-4" />}>
            Filters
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">ID</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Name</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Department</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Year</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Attendance</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">GPA</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 text-sm text-muted-foreground">{student.id}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm">
                        {student.name.charAt(0)}
                      </div>
                      <span className="font-medium text-foreground">{student.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{student.dept}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">{student.year}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 max-w-[80px] h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            student.attendance >= 85
                              ? "bg-[#10B981]"
                              : student.attendance >= 75
                              ? "bg-[#F59E0B]"
                              : "bg-[#EF4444]"
                          }`}
                          style={{ width: `${student.attendance}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">{student.attendance}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-foreground">{student.gpa}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        student.status === "Active"
                          ? "bg-[#10B981]/10 text-[#10B981]"
                          : "bg-[#F59E0B]/10 text-[#F59E0B]"
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button className="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
                        View
                      </button>
                      <button className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors">
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {students.length} of {students.length} students
          </p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-muted rounded hover:bg-accent transition-colors text-sm">
              Previous
            </button>
            <button className="px-3 py-1 bg-primary text-white rounded hover:bg-primary/90 transition-colors text-sm">
              1
            </button>
            <button className="px-3 py-1 bg-muted rounded hover:bg-accent transition-colors text-sm">
              2
            </button>
            <button className="px-3 py-1 bg-muted rounded hover:bg-accent transition-colors text-sm">
              Next
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
