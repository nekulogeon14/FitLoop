import { useQuery } from "@tanstack/react-query";
import { memberService } from "../../services/memberService";
import { progressService } from "../../services/progressService";
import { calculateConsistency } from "../../utils/fitness";
import StatusPill from "../../components/StatusPill";

export default function AdminDashboard() {
  const members = useQuery({ queryKey: ["members"], queryFn: () => memberService.list() }).data ?? [];
  return <div className="page"><header className="page-header"><div><p className="eyebrow">ADMIN CONTROL</p><h1>Members overview.</h1><p className="lede">See who is building momentum and who needs attention.</p></div></header>
    <section className="admin-stats"><div><span>Total members</span><strong>{members.length}</strong></div><div><span>Active</span><strong>{members.length}</strong></div><div><span>Avg consistency</span><strong>{members.length ? Math.round(members.reduce((a,m)=>a,0)) || "—" : "—"}</strong></div></section>
    <div className="history-table admin-table"><div className="history-head"><span>Member</span><span>Weight</span><span>Consistency</span><span>Calories</span><span>Protein</span><span>Steps</span><span>Status</span></div>
    {members.map(m => <MemberRow key={m.id} member={m} />)}</div>
  </div>;
}
function MemberRow({ member }: { member: any }) {
  const progress = useQuery({ queryKey: ["progress", member.id], queryFn: () => progressService.list(member.id) }).data ?? [];
  const consistency = calculateConsistency(progress.slice(0,7), member.targets);
  return <div className="history-row"><span><b>{member.name}</b><small>{member.email}</small></span><span>{member.currentWeightKg} kg</span><span>{consistency}%</span><span>{member.targets.calories}</span><span>{member.targets.protein}g</span><span>{member.targets.steps.toLocaleString()}</span><StatusPill label={consistency >= 75 ? "On Track" : "Needs Attention"} /></div>;
}
