import { useState } from "react";
import { Calendar, RefreshCw, Download, AlertCircle } from "lucide-react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

const sampleTimetable = {
  A: {
    Monday: [
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Lab-A", color: "#1E3A8A" },
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Room-12", color: "#6366F1" },
      { subject: "OS", faculty: "Dr. Williams", room: "Lab-B", color: "#8B5CF6" },
      null,
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      { subject: "Networks", faculty: "Dr. Davis", room: "Room-15", color: "#F59E0B" },
      null,
    ],
    Tuesday: [
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Lab-A", color: "#6366F1" },
      { subject: "OS", faculty: "Dr. Williams", room: "Room-10", color: "#8B5CF6" },
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Lab-B", color: "#1E3A8A" },
      null,
      { subject: "Networks", faculty: "Dr. Davis", room: "Lab-A", color: "#F59E0B" },
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      null,
    ],
    Wednesday: [
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Lab-A", color: "#1E3A8A" },
      { subject: "Networks", faculty: "Dr. Davis", room: "Room-15", color: "#F59E0B" },
      null,
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Lab-B", color: "#6366F1" },
      { subject: "OS", faculty: "Dr. Williams", room: "Room-10", color: "#8B5CF6" },
      null,
    ],
    Thursday: [
      { subject: "OS", faculty: "Dr. Williams", room: "Lab-B", color: "#8B5CF6" },
      { subject: "Networks", faculty: "Dr. Davis", room: "Lab-A", color: "#F59E0B" },
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      null,
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Lab-A", color: "#1E3A8A" },
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Room-12", color: "#6366F1" },
      null,
    ],
    Friday: [
      { subject: "Networks", faculty: "Dr. Davis", room: "Lab-A", color: "#F59E0B" },
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Lab-B", color: "#6366F1" },
      null,
      { subject: "OS", faculty: "Dr. Williams", room: "Room-10", color: "#8B5CF6" },
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Lab-A", color: "#1E3A8A" },
      null,
    ],
    Saturday: [
      { subject: "Lab Session", faculty: "All Faculty", room: "Labs", color: "#3B82F6" },
      { subject: "Lab Session", faculty: "All Faculty", room: "Labs", color: "#3B82F6" },
      { subject: "Lab Session", faculty: "All Faculty", room: "Labs", color: "#3B82F6" },
      null,
      null,
      null,
      null,
    ],
  },
  B: {
    Monday: [
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Lab-B", color: "#6366F1" },
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Room-10", color: "#1E3A8A" },
      { subject: "Networks", faculty: "Dr. Davis", room: "Lab-A", color: "#F59E0B" },
      null,
      { subject: "OS", faculty: "Dr. Williams", room: "Lab-B", color: "#8B5CF6" },
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      null,
    ],
    Tuesday: [
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      { subject: "Networks", faculty: "Dr. Davis", room: "Lab-A", color: "#F59E0B" },
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Room-12", color: "#6366F1" },
      null,
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Lab-A", color: "#1E3A8A" },
      { subject: "OS", faculty: "Dr. Williams", room: "Room-10", color: "#8B5CF6" },
      null,
    ],
    Wednesday: [
      { subject: "OS", faculty: "Dr. Williams", room: "Lab-B", color: "#8B5CF6" },
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Lab-A", color: "#6366F1" },
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      null,
      { subject: "Networks", faculty: "Dr. Davis", room: "Room-15", color: "#F59E0B" },
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Lab-A", color: "#1E3A8A" },
      null,
    ],
    Thursday: [
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Lab-A", color: "#1E3A8A" },
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      { subject: "OS", faculty: "Dr. Williams", room: "Room-10", color: "#8B5CF6" },
      null,
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Lab-B", color: "#6366F1" },
      { subject: "Networks", faculty: "Dr. Davis", room: "Lab-A", color: "#F59E0B" },
      null,
    ],
    Friday: [
      { subject: "Networks", faculty: "Dr. Davis", room: "Lab-A", color: "#F59E0B" },
      { subject: "OS", faculty: "Dr. Williams", room: "Lab-B", color: "#8B5CF6" },
      { subject: "Data Structures", faculty: "Dr. Smith", room: "Room-10", color: "#1E3A8A" },
      null,
      { subject: "Web Dev", faculty: "Dr. Brown", room: "Lab-C", color: "#10B981" },
      { subject: "DBMS", faculty: "Dr. Johnson", room: "Room-12", color: "#6366F1" },
      null,
    ],
    Saturday: [
      { subject: "Lab Session", faculty: "All Faculty", room: "Labs", color: "#3B82F6" },
      { subject: "Lab Session", faculty: "All Faculty", room: "Labs", color: "#3B82F6" },
      { subject: "Lab Session", faculty: "All Faculty", room: "Labs", color: "#3B82F6" },
      null,
      null,
      null,
      null,
    ],
  },
};

export function TimetablePage() {
  const [section, setSection] = useState<"A" | "B">("A");
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            AI-Powered Timetable
          </h1>
          <p className="text-muted-foreground mt-1">
            Auto-generated conflict-free schedule
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" icon={<Download className="w-4 h-4" />}>
            Export
          </Button>
          <Button
            variant="primary"
            icon={
              generating ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )
            }
            onClick={handleGenerate}
            disabled={generating}
          >
            {generating ? "Generating..." : "Generate"}
          </Button>
        </div>
      </div>

      {/* Section Toggle */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-foreground">Section:</span>
        <div className="flex gap-2">
          {(["A", "B"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSection(s)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                section === s
                  ? "bg-primary text-white shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              Section {s}
            </button>
          ))}
        </div>
      </div>

      {/* Alert Banner */}
      <div className="bg-[#10B981]/10 border border-[#10B981]/20 rounded-xl p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-medium text-[#10B981]">No Conflicts Detected</p>
          <p className="text-sm text-muted-foreground mt-1">
            All classes are scheduled without faculty or room conflicts
          </p>
        </div>
      </div>

      {/* Timetable Grid */}
      <Card padding={false} className="overflow-x-auto">
        <div className="min-w-[1000px]">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="p-4 text-left font-semibold text-foreground bg-muted/50 sticky left-0">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    <span>Day / Time</span>
                  </div>
                </th>
                {timeSlots.map((time) => (
                  <th
                    key={time}
                    className="p-4 text-center font-medium text-foreground bg-muted/50"
                  >
                    {time}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map((day) => (
                <tr key={day} className="border-b border-border hover:bg-muted/30 transition-colors">
                  <td className="p-4 font-medium text-foreground bg-card sticky left-0 border-r border-border">
                    {day}
                  </td>
                  {sampleTimetable[section][day as keyof typeof sampleTimetable.A].map(
                    (slot, idx) => (
                      <td key={idx} className="p-2">
                        {slot ? (
                          <div
                            className="rounded-lg p-3 h-full min-h-[80px] flex flex-col justify-center transition-transform hover:scale-105 cursor-pointer"
                            style={{
                              backgroundColor: slot.color + "15",
                              borderLeft: `4px solid ${slot.color}`,
                            }}
                          >
                            <p
                              className="font-semibold text-sm mb-1"
                              style={{ color: slot.color }}
                            >
                              {slot.subject}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {slot.faculty}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {slot.room}
                            </p>
                          </div>
                        ) : (
                          <div className="rounded-lg p-3 h-full min-h-[80px] flex items-center justify-center bg-muted/30">
                            <span className="text-xs text-muted-foreground">
                              Break
                            </span>
                          </div>
                        )}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Legend */}
      <div className="flex items-center gap-6 flex-wrap">
        <span className="text-sm font-medium text-foreground">Legend:</span>
        {[
          { color: "#1E3A8A", label: "Data Structures" },
          { color: "#6366F1", label: "DBMS" },
          { color: "#8B5CF6", label: "OS" },
          { color: "#10B981", label: "Web Dev" },
          { color: "#F59E0B", label: "Networks" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
