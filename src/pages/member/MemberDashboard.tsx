import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { memberService } from "../../services/memberService";
import { progressService } from "../../services/progressService";
import { useAuthStore } from "../../store/authStore";
import { calculateConsistency, calculateDailyScore, calculateWeeklyAverageWeight, evaluateProgress } from "../../utils/fitness";
import StatusPill from "../../components/StatusPill";

export default function MemberDashboard() {
  const id = useAuthStore(s => s.userId);
  const member = useQuery({ queryKey: ["member", id], queryFn: () => memberService.getById(id), enabled: !!id }).data;
  const progress = useQuery({ queryKey: ["progress", id], queryFn: () => progressService.list(id), enabled: !!id }).data ?? [];
  if (!member) return <div className="page"><p>Loading...</p></div>;
  const today = progress.find(p => p.date === new Date().toISOString().slice(0, 10));
  const consistency = calculateConsistency(progress.slice(0, 7), member.targets);
  const avg = calculateWeeklyAverageWeight(progress.slice(0, 7));
  const recommendation = evaluateProgress(progress, member);
  const score = today ? calculateDailyScore(today, member.targets) : null;
  return <div className="page">
    <header className="page-header"><div><p className="eyebrow">TUESDAY · TODAY</p><h1>Good morning, {member.name.split(" ")[0]}.</h1><p className="lede">Focus on what you can control today.</p></div><Link className="primary-button" to="/member/today">Log today's progress</Link></header>
    <section className="hero-grid">
      <div className="hero-number"><p className="eyebrow">CURRENT WEIGHT</p><strong>{today?.weightKg ?? member.currentWeightKg}<small> kg</small></strong><span>7-day avg {avg ?? "—"} kg</span></div>
      <div className="consistency"><p className="eyebrow">7-DAY CONSISTENCY</p><strong>{consistency}%</strong><StatusPill label={consistency >= 85 ? "On Track" : consistency >= 75 ? "Needs Attention" : "Focus on Consistency"} /></div>
      <div className="focus"><p className="eyebrow">YOUR NEXT FOCUS</p><h2>{recommendation.title}</h2><p>{recommendation.message}</p></div>
    </section>
    <div className="section-heading"><h2>Today's targets</h2><Link to="/member/today">Edit log →</Link></div>
    <section className="metric-grid">
      {[
        ["Calories", today?.calories ?? 0, member.targets.calories, "kcal"],
        ["Protein", today?.protein ?? 0, member.targets.protein, "g"],
        ["Steps", today?.steps ?? 0, member.targets.steps, ""],
        ["Workout", today?.workoutCompleted ? "Done" : "Not logged", member.targets.workoutDays, ""]
      ].map(([label, value, target, unit]) => <div className="metric" key={label as string}><span>{label}</span><strong>{value}{unit && <small> {unit}</small>}</strong><em>Target {target}{label === "Protein" ? "g" : label === "Calories" ? " kcal" : label === "Steps" ? "" : " days/week"}</em></div>)}
    </section>
    <div className="section-heading"><h2>Today's score</h2>{score && <StatusPill label={`${score.achieved}/4 · ${score.label}`} />}</div>
    {!today && <div className="empty-state"><h2>Your journey starts here.</h2><p>No log for today yet. It takes less than a minute to record your progress.</p><Link className="primary-button" to="/member/today">Log today's progress</Link></div>}
  </div>;
}
