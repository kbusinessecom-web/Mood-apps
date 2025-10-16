// Onboarding.tsx: Consentements + questionnaire PHQ-9/WHO-5
import { useState } from 'react';

export default function Onboarding() {
  const [consentHealth, setConsentHealth] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [phq9, setPhq9] = useState(Array(9).fill(0));
  const [who5, setWho5] = useState(Array(5).fill(0));

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Onboarding</h1>
      <div className="p-4 bg-white rounded shadow">
        <h2 className="font-medium mb-2">Consentements</h2>
        <label className="block"><input type="checkbox" checked={consentHealth} onChange={e=>setConsentHealth(e.target.checked)} /> Je consens à la collecte de données de santé.</label>
        <label className="block"><input type="checkbox" checked={consentMarketing} onChange={e=>setConsentMarketing(e.target.checked)} /> Je consens à recevoir des informations marketing.</label>
      </div>
      <div className="p-4 bg-white rounded shadow">
        <h2 className="font-medium mb-2">PHQ-9</h2>
        {phq9.map((v, i) => (
          <div key={i} className="mb-2">
            Q{i+1}: <input type="number" min={0} max={3} value={v} onChange={e=>{
              const a=[...phq9]; a[i]=parseInt(e.target.value)||0; setPhq9(a);
            }} />
          </div>
        ))}
      </div>
      <div className="p-4 bg-white rounded shadow">
        <h2 className="font-medium mb-2">WHO-5</h2>
        {who5.map((v, i) => (
          <div key={i} className="mb-2">
            Q{i+1}: <input type="number" min={0} max={5} value={v} onChange={e=>{
              const a=[...who5]; a[i]=parseInt(e.target.value)||0; setWho5(a);
            }} />
          </div>
        ))}
      </div>
      <button className="bg-sage text-white px-4 py-2 rounded">Soumettre</button>
    </div>
  );
}
