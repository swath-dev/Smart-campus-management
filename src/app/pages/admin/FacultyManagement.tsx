import { Search, Plus, Download, Filter, Mail, Phone } from "lucide-react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";

const faculty = [
  { id: "FAC001", name: "Dr. Smith", dept: "Computer Science", subject: "Data Structures", email: "smith@university.edu", phone: "+1 234 567 8901", classes: 12 },
  { id: "FAC002", name: "Dr. Johnson", dept: "Computer Science", subject: "DBMS", email: "johnson@university.edu", phone: "+1 234 567 8902", classes: 10 },
  { id: "FAC003", name: "Dr. Williams", dept: "Computer Science", subject: "Operating Systems", email: "williams@university.edu", phone: "+1 234 567 8903", classes: 11 },
  { id: "FAC004", name: "Dr. Brown", dept: "Information Tech", subject: "Web Development", email: "brown@university.edu", phone: "+1 234 567 8904", classes: 8 },
  { id: "FAC005", name: "Dr. Davis", dept: "Computer Science", subject: "Networks", email: "davis@university.edu", phone: "+1 234 567 8905", classes: 9 },
  { id: "FAC006", name: "Dr. Garcia", dept: "Electronics", subject: "Digital Systems", email: "garcia@university.edu", phone: "+1 234 567 8906", classes: 13 },
];

export function FacultyManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Faculty Management</h1>
          <p className="text-muted-foreground mt-1">Manage faculty members and assignments</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={<Download className="w-4 h-4" />}>
            Export
          </Button>
          <Button variant="primary" icon={<Plus className="w-4 h-4" />}>
            Add Faculty
          </Button>
        </div>
      </div>

      <Card>
        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search faculty..."
              className="w-full pl-11 pr-4 py-2.5 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
            />
          </div>
          <Button variant="outline" icon={<Filter className="w-4 h-4" />}>
            Filters
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculty.map((member) => (
            <div
              key={member.id}
              className="p-6 bg-muted/30 rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-md"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-lg font-semibold">
                  {member.name.split(" ")[1].charAt(0)}
                </div>
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                  {member.id}
                </span>
              </div>

              <h3 className="font-semibold text-foreground mb-1">
                {member.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {member.subject}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>{member.phone}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">Classes/Week</p>
                  <p className="text-lg font-semibold text-foreground">
                    {member.classes}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg hover:bg-primary/90 transition-colors">
                    View
                  </button>
                  <button className="px-3 py-1.5 bg-muted text-muted-foreground text-sm rounded-lg hover:bg-accent transition-colors">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
