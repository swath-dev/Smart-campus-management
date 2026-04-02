import { useState } from "react";
import { Search, Filter, Mail, Phone, UserCheck, UserX } from "lucide-react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";

const students = [
  {
    id: "CS001",
    name: "John Doe",
    email: "john.doe@university.edu",
    phone: "+1 234-567-8901",
    section: "A",
    attendance: 92,
    subjects: ["CS-301", "CS-401"],
  },
  {
    id: "CS002",
    name: "Jane Smith",
    email: "jane.smith@university.edu",
    phone: "+1 234-567-8902",
    section: "A",
    attendance: 88,
    subjects: ["CS-301", "CS-302"],
  },
  {
    id: "CS003",
    name: "Mike Johnson",
    email: "mike.j@university.edu",
    phone: "+1 234-567-8903",
    section: "B",
    attendance: 95,
    subjects: ["CS-301", "CS-401"],
  },
  {
    id: "CS004",
    name: "Sarah Williams",
    email: "sarah.w@university.edu",
    phone: "+1 234-567-8904",
    section: "A",
    attendance: 78,
    subjects: ["CS-302", "CS-401"],
  },
  {
    id: "CS005",
    name: "Tom Brown",
    email: "tom.brown@university.edu",
    phone: "+1 234-567-8905",
    section: "B",
    attendance: 90,
    subjects: ["CS-301", "CS-302"],
  },
  {
    id: "CS006",
    name: "Emily Davis",
    email: "emily.d@university.edu",
    phone: "+1 234-567-8906",
    section: "A",
    attendance: 85,
    subjects: ["CS-301", "CS-401"],
  },
  {
    id: "CS007",
    name: "Chris Wilson",
    email: "chris.w@university.edu",
    phone: "+1 234-567-8907",
    section: "B",
    attendance: 93,
    subjects: ["CS-302", "CS-401"],
  },
  {
    id: "CS008",
    name: "Anna Martinez",
    email: "anna.m@university.edu",
    phone: "+1 234-567-8908",
    section: "A",
    attendance: 67,
    subjects: ["CS-301", "CS-302"],
  },
];

export function StudentList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSection, setSelectedSection] = useState("All");
  const [selectedSubject, setSelectedSubject] = useState("All");

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSection =
      selectedSection === "All" || student.section === selectedSection;
    const matchesSubject =
      selectedSubject === "All" || student.subjects.includes(selectedSubject);
    return matchesSearch && matchesSection && matchesSubject;
  });

  const avgAttendance =
    filteredStudents.reduce((sum, s) => sum + s.attendance, 0) /
    filteredStudents.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Students</h1>
        <p className="text-muted-foreground mt-1">
          Manage and view your students' information
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Total Students</p>
            <p className="text-3xl font-bold text-foreground">
              {filteredStudents.length}
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">
              Average Attendance
            </p>
            <p className="text-3xl font-bold text-primary">
              {avgAttendance.toFixed(1)}%
            </p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">
              At-Risk Students
            </p>
            <p className="text-3xl font-bold text-destructive">
              {filteredStudents.filter((s) => s.attendance < 75).length}
            </p>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="px-4 py-2.5 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="All">All Sections</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
            </select>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-4 py-2.5 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="All">All Subjects</option>
              <option value="CS-301">CS-301</option>
              <option value="CS-302">CS-302</option>
              <option value="CS-401">CS-401</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Student List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredStudents.map((student) => (
          <Card key={student.id}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                  {student.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {student.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{student.id}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      Section {student.section}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 mb-1">
                  {student.attendance >= 75 ? (
                    <UserCheck className="w-4 h-4 text-[#10B981]" />
                  ) : (
                    <UserX className="w-4 h-4 text-destructive" />
                  )}
                  <span
                    className={`font-semibold ${
                      student.attendance >= 75
                        ? "text-[#10B981]"
                        : "text-destructive"
                    }`}
                  >
                    {student.attendance}%
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">Attendance</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <a
                  href={`mailto:${student.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {student.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                {student.phone}
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-muted-foreground mb-2">Enrolled Courses</p>
              <div className="flex flex-wrap gap-2">
                {student.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="px-2 py-1 bg-muted text-foreground text-xs rounded"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm" fullWidth>
                View Details
              </Button>
              <Button variant="primary" size="sm" fullWidth>
                Contact
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredStudents.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg font-medium text-foreground mb-2">
              No students found
            </p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your filters or search term
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
