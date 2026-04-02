import { Calendar, Clock, MapPin, Users } from "lucide-react";
import { Card } from "../../components/Card";
import { useState } from "react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

const facultySchedule = {
  Monday: [
    { time: "9:00 AM", subject: "Data Structures", code: "CS-301", section: "A", room: "Lab-A", students: 45 },
    { time: "2:00 PM", subject: "Operating Systems", code: "CS-401", section: "A", room: "Lab-B", students: 38 },
  ],
  Tuesday: [
    { time: "11:00 AM", subject: "DBMS", code: "CS-302", section: "B", room: "Room-12", students: 42 },
  ],
  Wednesday: [
    { time: "9:00 AM", subject: "Data Structures", code: "CS-301", section: "B", room: "Lab-A", students: 43 },
    { time: "3:00 PM", subject: "DBMS", code: "CS-302", section: "A", room: "Room-12", students: 40 },
  ],
  Thursday: [
    { time: "10:00 AM", subject: "Operating Systems", code: "CS-401", section: "B", room: "Lab-B", students: 35 },
    { time: "2:00 PM", subject: "Data Structures", code: "CS-301", section: "A", room: "Lab-A", students: 45 },
  ],
  Friday: [
    { time: "11:00 AM", subject: "DBMS", code: "CS-302", section: "B", room: "Room-12", students: 42 },
    { time: "1:00 PM", subject: "Operating Systems", code: "CS-401", section: "A", room: "Lab-B", students: 38 },
  ],
  Saturday: [
    { time: "9:00 AM", subject: "Data Structures", code: "CS-301", section: "A", room: "Lab-A", students: 45 },
  ],
};

export function FacultyTimetable() {
  const [selectedDay, setSelectedDay] = useState("Monday");

  const getClassForTimeSlot = (day: string, time: string) => {
    const schedule = facultySchedule[day as keyof typeof facultySchedule];
    return schedule?.find((cls) => cls.time === time);
  };

  const totalClasses = Object.values(facultySchedule).reduce(
    (acc, classes) => acc + classes.length,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Timetable</h1>
          <p className="text-muted-foreground mt-1">
            Your weekly teaching schedule
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-primary">{totalClasses}</p>
          <p className="text-sm text-muted-foreground">Classes/Week</p>
        </div>
      </div>

      {/* Day Selector - Mobile */}
      <div className="lg:hidden">
        <select
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
          className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 text-foreground"
        >
          {days.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </div>

      {/* Weekly Grid - Desktop */}
      <Card className="hidden lg:block overflow-x-auto">
        <div className="min-w-[900px]">
          {/* Header */}
          <div className="grid grid-cols-7 gap-4 mb-4">
            <div className="text-sm font-semibold text-muted-foreground">Time</div>
            {days.map((day) => (
              <div key={day} className="text-center">
                <div className="font-semibold text-foreground">{day}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {facultySchedule[day as keyof typeof facultySchedule]?.length || 0} classes
                </div>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          <div className="space-y-2">
            {timeSlots.map((time) => (
              <div key={time} className="grid grid-cols-7 gap-4">
                <div className="flex items-center text-sm font-medium text-muted-foreground">
                  <Clock className="w-4 h-4 mr-2" />
                  {time}
                </div>
                {days.map((day) => {
                  const classData = getClassForTimeSlot(day, time);
                  return (
                    <div key={`${day}-${time}`} className="min-h-[80px]">
                      {classData ? (
                        <div className="h-full p-3 bg-gradient-to-br from-primary/10 to-primary/5 border-l-4 border-primary rounded-lg hover:shadow-md transition-shadow">
                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-foreground line-clamp-1">
                              {classData.subject}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {classData.code}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <MapPin className="w-3 h-3" />
                              {classData.room}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Users className="w-3 h-3" />
                              Sec {classData.section} • {classData.students}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="h-full bg-muted/30 rounded-lg" />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Daily View - Mobile */}
      <div className="lg:hidden space-y-4">
        {timeSlots.map((time) => {
          const classData = getClassForTimeSlot(selectedDay, time);
          return (
            <Card key={time}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="px-3 py-2 bg-primary/10 rounded-lg">
                    <Clock className="w-4 h-4 text-primary mb-1" />
                    <p className="text-xs font-medium text-foreground">{time}</p>
                  </div>
                </div>
                {classData ? (
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      {classData.subject}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {classData.code} • Section {classData.section}
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {classData.room}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {classData.students} students
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 text-sm text-muted-foreground italic">
                    No class scheduled
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Weekly Summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {days.map((day) => {
          const classes = facultySchedule[day as keyof typeof facultySchedule] || [];
          const totalStudents = classes.reduce((sum, cls) => sum + cls.students, 0);
          return (
            <Card key={day}>
              <div className="text-center">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  {day}
                </p>
                <p className="text-2xl font-bold text-foreground mb-1">
                  {classes.length}
                </p>
                <p className="text-xs text-muted-foreground">
                  {totalStudents} students
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
