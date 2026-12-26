import { useEffect, useState } from 'react';
import { AccessScreen } from './app/AccessScreen';
import { CommunityShell } from './app/CommunityShell';
import { request } from './app/api';
import type { Member } from './app/types';

function RebuiltExperience() {
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    request<{ member: Member }>('me')
      .then(result => { if (active) setMember(result.member); })
      .catch(() => { if (active) setMember(null); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function authenticated() {
    try {
      const result = await request<{ member: Member }>('me');
      setMember(result.member);
    } catch {
      setMember(null);
    }
  }

  if (loading) return <main className="tc-startup"><span className="tc-startup__mark">THE CIRCLE</span><p>Preparando tu espacio…</p></main>;
  return member
    ? <CommunityShell member={member} onLogout={() => setMember(null)} />
    : <AccessScreen onAuthenticated={() => { void authenticated(); }} />;
}

export function App() {
  return <RebuiltExperience />;
}

export default App;
