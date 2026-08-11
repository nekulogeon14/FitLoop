import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { memberService } from "../../services/memberService";
import { progressService } from "../../services/progressService";
import { useAuthStore } from "../../store/authStore";
import type { DailyProgress } from "../../types/domain";

const todayString = () => new Date().toISOString().slice(0, 10);

export default function DailyTrackerPage() {
  const memberId = useAuthStore(s => s.userId);
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const member = useQuery({ queryKey: ["member", memberId], queryFn: () => memberService.getById(memberId) }).data;
  const progress = useQuery({ queryKey: ["progress", memberId], queryFn: () => progressService.list(memberId) }).data ?? [];
  const editId = new URLSearchParams(location.search).get("id");
  const existing = useMemo(() => editId ? progress.find(p => p.id === editId) : progress.find(p => p.date === todayString()), [editId, progress]);

  const [date, setDate] = useState(todayString());
  const [weightKg, setWeightKg] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [steps, setSteps] = useState("");
  const [workoutCompleted, setWorkoutCompleted] = useState(false);
  const [workoutType, setWorkoutType] = useState("");
  const [sleepHours, setSleepHours] = useState("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!existing) {
      setDate(editId ? todayString() : todayString()); return;
    }
    setDate(existing.date); setWeightKg(existing.weightKg?.toString() ?? ""); setCalories(existing.calories.toString());
    setProtein(existing.protein.toString()); setSteps(existing.steps.toString()); setWorkoutCompleted(existing.workoutCompleted);
    setWorkoutType(existing.workoutType ?? ""); setSleepHours(existing.sleepHours?.toString() ?? ""); setNotes(existing.notes ?? "");
  }, [existing, editId]);

  const save = useMutation({
    mutationFn: (record: DailyProgress) => progressService.save(record),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["progress", memberId] }); setMessage("Progress saved."); setTimeout(() => setMessage(""), 2500); }
  });

  if (!member) return <div className="page">Loading...</div>;

  function submit(e: FormEvent) {
    e.preventDefault();
    const record: DailyProgress = {
      id: existing?.id ?? `p-${crypto.randomUUID()}`,
      memberId,
      date,
      weightKg: weightKg ? Number(weightKg) : undefined,
      calories: Number(calories),
      protein: Number(protein),
      steps: Number(steps),
      workoutCompleted,
      workoutType: workoutType || undefined,
      sleepHours: sleepHours ? Number(sleepHours) : undefined,
      notes: notes.trim() || undefined,
      updatedAt: new Date().toISOString()
    };
    save.mutate(record);
  }

  return <div className="page narrow-page">
    <Link className="back-link" to="/member/dashboard">← Back to dashboard</Link>
    <header className="page-header compact"><div><p className="eyebrow">{existing ? "EDIT PROGRESS" : "DAILY TRACKER"}</p><h1>{existing ? "Update your day." : "How did today go?"}</h1><p className="lede">Keep it simple. The goal is consistency, not perfection.</p></div></header>
    <form className="tracker-form" onSubmit={submit}>
      <label>Date<input type="date" value={date} max={todayString()} onChange={e => setDate(e.target.value)} required /></label>
      <div className="form-grid">
        <label>Weight (kg)<input type="number" step="0.1" min="20" max="400" value={weightKg} onChange={e => setWeightKg(e.target.value)} placeholder={member.currentWeightKg.toString()} /></label>
        <label>Calories<input type="number" min="0" max="10000" value={calories} onChange={e => setCalories(e.target.value)} required placeholder={member.targets.calories.toString()} /></label>
        <label>Protein (g)<input type="number" min="0" max="1000" value={protein} onChange={e => setProtein(e.target.value)} required placeholder={member.targets.protein.toString()} /></label>
        <label>Steps<input type="number" min="0" max="100000" value={steps} onChange={e => setSteps(e.target.value)} required placeholder={member.targets.steps.toString()} /></label>
      </div>
      <div className="workout-toggle"><div><span className="eyebrow">WORKOUT</span><h3>Did you complete your planned workout?</h3></div><button type="button" className={workoutCompleted ? "toggle active" : "toggle"} onClick={() => setWorkoutCompleted(v => !v)} aria-pressed={workoutCompleted}>{workoutCompleted ? "Completed ✓" : "Not yet"}</button></div>
      {workoutCompleted && <label>Workout type<select value={workoutType} onChange={e => setWorkoutType(e.target.value)}><option value="">Select one</option><option>Strength</option><option>Cardio</option><option>Sports</option><option>Mobility</option><option>Other</option></select></label>}
      <div className="form-grid">
        <label>Sleep (hours)<input type="number" min="0" max="24" step="0.5" value={sleepHours} onChange={e => setSleepHours(e.target.value)} /></label>
      </div>
      <label>Notes <textarea rows={4} maxLength={500} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Anything worth remembering about today?" /></label>
      {message && <div className="success-message">{message}</div>}
      <div className="form-actions"><button className="primary-button" disabled={save.isPending}>{save.isPending ? "Saving..." : "Save progress"}</button>{existing && <button type="button" className="secondary-button" onClick={() => navigate("/member/history")}>Cancel</button>}</div>
    </form>
  </div>;
}
