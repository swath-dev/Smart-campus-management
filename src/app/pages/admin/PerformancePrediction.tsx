import { useState } from "react";
import { TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

const progressData = [
  { month: "Jan", score: 65 },
  { month: "Feb", score: 68 },
  { month: "Mar", score: 72 },
  { month: "Apr", score: 75 },
  { month: "May", score: 78 },
  { month: "Predicted", score: 82 },
];

const performanceRadar = [
  { subject: "Attendance", value: 85 },
  { subject: "Assignments", value: 78 },
  { subject: "Mid-Term", value: 72 },
  { subject: "Participation", value: 90 },
  { subject: "Projects", value: 88 },
];

export function PerformancePrediction() {
  const [formData, setFormData] = useState({
    studentId: "",
    attendance: "",
    assignment1: "",
    assignment2: "",
    midterm: "",
  });
  const [prediction, setPrediction] = useState<{
    grade: string;
    score: number;
    risk: "low" | "medium" | "high";
  } | null>(null);

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    const avgScore =
      (Number(formData.attendance) +
        Number(formData.assignment1) +
        Number(formData.assignment2) +
        Number(formData.midterm)) /
      4;

    let grade = "F";
    if (avgScore >= 90) grade = "A+";
    else if (avgScore >= 85) grade = "A";
    else if (avgScore >= 80) grade = "B+";
    else if (avgScore >= 75) grade = "B";
    else if (avgScore >= 70) grade = "C+";
    else if (avgScore >= 65) grade = "C";
    else if (avgScore >= 60) grade = "D";

    let risk: "low" | "medium" | "high" = "low";
    if (avgScore < 60) risk = "high";
    else if (avgScore < 75) risk = "medium";

    setPrediction({ grade, score: avgScore, risk });
  };

  const getRiskColor = (risk: string) => {
    if (risk === "low") return "text-[#10B981]";
    if (risk === "medium") return "text-[#F59E0B]";
    return "text-[#EF4444]";
  };

  const getRiskBg = (risk: string) => {
    if (risk === "low") return "bg-[#10B981]/10";
    if (risk === "medium") return "bg-[#F59E0B]/10";
    return "bg-[#EF4444]/10";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Performance Prediction
        </h1>
        <p className="text-muted-foreground mt-1">
          AI-powered student performance forecasting
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Student Information
          </h3>
          <form onSubmit={handlePredict} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-foreground">Student ID</label>
              <input
                type="text"
                placeholder="e.g., CS001"
                value={formData.studentId}
                onChange={(e) =>
                  setFormData({ ...formData, studentId: e.target.value })
                }
                required
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-foreground">
                Attendance Rate (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                placeholder="85"
                value={formData.attendance}
                onChange={(e) =>
                  setFormData({ ...formData, attendance: e.target.value })
                }
                required
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-foreground">
                  Assignment 1 (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="75"
                  value={formData.assignment1}
                  onChange={(e) =>
                    setFormData({ ...formData, assignment1: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-foreground">
                  Assignment 2 (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  placeholder="80"
                  value={formData.assignment2}
                  onChange={(e) =>
                    setFormData({ ...formData, assignment2: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-foreground">Mid-Term Exam (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                placeholder="78"
                value={formData.midterm}
                onChange={(e) =>
                  setFormData({ ...formData, midterm: e.target.value })
                }
                required
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
              />
            </div>

            <Button
              type="submit"
              fullWidth
              icon={<TrendingUp className="w-4 h-4" />}
            >
              Predict Performance
            </Button>
          </form>
        </Card>

        {/* Prediction Result */}
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Prediction Result
          </h3>
          {prediction ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-gradient-to-br from-primary to-secondary rounded-xl text-white text-center">
                  <p className="text-sm opacity-80 mb-2">Predicted Grade</p>
                  <p className="text-5xl font-bold">{prediction.grade}</p>
                </div>
                <div className="p-6 bg-muted rounded-xl text-center">
                  <p className="text-sm text-muted-foreground mb-2">
                    Average Score
                  </p>
                  <p className="text-5xl font-bold text-foreground">
                    {prediction.score.toFixed(1)}
                  </p>
                </div>
              </div>

              <div
                className={`p-4 rounded-xl flex items-start gap-3 ${getRiskBg(
                  prediction.risk
                )}`}
              >
                {prediction.risk === "low" ? (
                  <CheckCircle
                    className={`w-6 h-6 flex-shrink-0 ${getRiskColor(
                      prediction.risk
                    )}`}
                  />
                ) : (
                  <AlertTriangle
                    className={`w-6 h-6 flex-shrink-0 ${getRiskColor(
                      prediction.risk
                    )}`}
                  />
                )}
                <div>
                  <p className={`font-semibold ${getRiskColor(prediction.risk)}`}>
                    {prediction.risk === "low"
                      ? "Low Risk"
                      : prediction.risk === "medium"
                      ? "Medium Risk"
                      : "High Risk"}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {prediction.risk === "low"
                      ? "Student is performing well and on track."
                      : prediction.risk === "medium"
                      ? "Student needs some attention and support."
                      : "Immediate intervention required."}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-3">
                  Recommendations
                </h4>
                <ul className="space-y-2">
                  {prediction.score < 70 && (
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      Schedule one-on-one tutoring sessions
                    </li>
                  )}
                  {Number(formData.attendance) < 75 && (
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                      Improve attendance rate
                    </li>
                  )}
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                    Focus on assignment submissions
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                    Encourage active class participation
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                Enter student information and click predict to see results
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Performance Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#1E3A8A"
                strokeWidth={3}
                dot={{ fill: "#1E3A8A", r: 5 }}
                strokeDasharray={
                  progressData.map((_, i) =>
                    i === progressData.length - 1 ? "5 5" : ""
                  ) as any
                }
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Dotted line indicates predicted score
          </p>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Performance Analysis
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={performanceRadar}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis dataKey="subject" stroke="#6B7280" />
              <PolarRadiusAxis stroke="#6B7280" />
              <Radar
                dataKey="value"
                stroke="#1E3A8A"
                fill="#1E3A8A"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
