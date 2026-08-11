import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { memberService } from "../../services/memberService";
import { progressService } from "../../services/progressService";
import { useAuthStore } from "../../store/authStore";
import { calculateDailyScore } from "../../utils/fitness";

export default function ProgressHistoryPage() {
  const memberId = useAuthStore(s => s.userId);
  const member = useQuery({ queryKey: ["member", memberId], queryFn: () => memberService.getById(memberId) }).data;
  const progress = useQuery({ queryKey: ["progress", memberId], queryFn: () => progressService.list(memberId) }).data ?? [];
  return <div className="page">
    <header className="page-header"><div><p className="eyebrow">YOUR JOURNEY</p><h1>Progress history.</h1><p className="lede">Look for patterns over time, not perfect individual days.</p></div><Link className="primary-button" to="/member/today">Add today's progress</Link></header>
    <div className="history-table">
      <div className="history-head"><span>Date</span><span>Weight</span><span>Calories</span><span>Protein</span><span>Steps</span><span>Workout</span><span>Score</span><span></span></div>
      {progress.length ? progress.map(item => {
        const score = member ? calculateDailyScore(item, member.targets) : null;
        return <div className="history-row" key={item.id}>
          <span><b>{new Date(`${item.date}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</b><small>{item.date}</small></span>
          <span>{item.weightKg ?? "—"} kg</span><span>{item.calories.toLocaleString()}</span><span>{item.protein}g</span><span>{item.steps.toLocaleString()}</span><span>{item.workoutCompleted ? "Completed" : "—"}</span><span className="score">{score?.achieved}/4</span>
          <Link className="edit-link" to={`/member/today?id=${item.id}`}>Edit</Link>
        </div>;
      }) : <div className="empty-state"><h2>No progress yet.</h2><p>Start logging your daily behaviors to build your history.</p></div>}
    </div>
  </div>;
}
