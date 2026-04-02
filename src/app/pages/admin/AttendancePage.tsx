import { useState } from "react";
import { Camera, Play, StopCircle, CheckCircle, XCircle, User } from "lucide-react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";

const mockStudents = [
  { id: "CS001", name: "John Doe", status: "present", time: "9:05 AM" },
  { id: "CS002", name: "Jane Smith", status: "present", time: "9:04 AM" },
  { id: "CS003", name: "Mike Johnson", status: "present", time: "9:06 AM" },
  { id: "CS004", name: "Sarah Williams", status: "pending", time: "-" },
  { id: "CS005", name: "Tom Brown", status: "present", time: "9:07 AM" },
  { id: "CS006", name: "Emily Davis", status: "pending", time: "-" },
  { id: "CS007", name: "Chris Wilson", status: "present", time: "9:05 AM" },
  { id: "CS008", name: "Anna Martinez", status: "absent", time: "-" },
];

export function AttendancePage() {
  const [isRecording, setIsRecording] = useState(false);
  const [students, setStudents] = useState(mockStudents);

  const handleStartStop = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setStudents((prev) =>
          prev.map((s) =>
            s.status === "pending" && Math.random() > 0.3
              ? { ...s, status: "present", time: "9:08 AM" }
              : s
          )
        );
      }, 2000);
    }
  };

  const presentCount = students.filter((s) => s.status === "present").length;
  const absentCount = students.filter((s) => s.status === "absent").length;
  const pendingCount = students.filter((s) => s.status === "pending").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Face Recognition Attendance
        </h1>
        <p className="text-muted-foreground mt-1">
          Real-time automated attendance tracking
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Camera Feed */}
        <div className="lg:col-span-2">
          <Card padding={false} className="overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Live Camera Feed</h3>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      isRecording ? "bg-[#EF4444] animate-pulse" : "bg-muted"
                    }`}
                  />
                  <span className="text-sm text-muted-foreground">
                    {isRecording ? "Recording" : "Standby"}
                  </span>
                </div>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 aspect-video flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <Camera className="w-24 h-24 text-white/20" />
              </div>

              {isRecording && (
                <div className="absolute inset-0 border-4 border-[#10B981] animate-pulse" />
              )}

              <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                <div className="bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg">
                  <p className="text-white text-sm">CS-301 Data Structures</p>
                  <p className="text-white/70 text-xs">Section A • Lab-A</p>
                </div>
                <div className="bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg">
                  <p className="text-white text-lg font-semibold">
                    {new Date().toLocaleTimeString()}
                  </p>
                </div>
              </div>

              {isRecording && (
                <div className="absolute bottom-4 left-4 bg-[#10B981] text-white px-4 py-2 rounded-lg flex items-center gap-2 animate-fade-in">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm">Scanning faces...</span>
                </div>
              )}
            </div>

            <div className="p-4 bg-muted/50 flex items-center justify-center">
              <Button
                variant={isRecording ? "danger" : "primary"}
                size="lg"
                icon={
                  isRecording ? (
                    <StopCircle className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )
                }
                onClick={handleStartStop}
              >
                {isRecording ? "Stop Attendance" : "Start Attendance"}
              </Button>
            </div>
          </Card>

          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <Card>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-6 h-6 text-[#10B981]" />
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {presentCount}
                </p>
                <p className="text-sm text-muted-foreground">Present</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-[#EF4444]/10 flex items-center justify-center mx-auto mb-2">
                  <XCircle className="w-6 h-6 text-[#EF4444]" />
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {absentCount}
                </p>
                <p className="text-sm text-muted-foreground">Absent</p>
              </div>
            </Card>
            <Card>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center mx-auto mb-2">
                  <User className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {pendingCount}
                </p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Student List */}
        <div>
          <Card padding={false} className="h-full flex flex-col">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">
                Recognized Students
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {presentCount} of {students.length} students present
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {students.map((student) => (
                <div
                  key={student.id}
                  className={`p-3 rounded-lg border transition-all ${
                    student.status === "present"
                      ? "bg-[#10B981]/5 border-[#10B981]/20"
                      : student.status === "absent"
                      ? "bg-[#EF4444]/5 border-[#EF4444]/20"
                      : "bg-muted border-border"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                          student.status === "present"
                            ? "bg-[#10B981]"
                            : student.status === "absent"
                            ? "bg-[#EF4444]"
                            : "bg-muted-foreground"
                        }`}
                      >
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {student.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {student.id}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {student.status === "present" ? (
                        <CheckCircle className="w-5 h-5 text-[#10B981] mb-1" />
                      ) : student.status === "absent" ? (
                        <XCircle className="w-5 h-5 text-[#EF4444] mb-1" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-muted-foreground mb-1" />
                      )}
                      <p className="text-xs text-muted-foreground">
                        {student.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-border">
              <Button variant="primary" fullWidth>
                Save Attendance
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
