import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

type InstallChoice = { outcome: 'accepted' | 'dismissed'; platform: string };
type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<InstallChoice>;
};

export function InstallAppButton() {
  const [installEvent, setInstallEvent] = useState<InstallPrompt | null>(null);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const capture = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPrompt);
    };
    const installed = () => setInstallEvent(null);
    window.addEventListener('beforeinstallprompt', capture);
    window.addEventListener('appinstalled', installed);
    return () => {
      window.removeEventListener('beforeinstallprompt', capture);
      window.removeEventListener('appinstalled', installed);
    };
  }, []);

  async function install() {
    if (!installEvent || installing) return;
    setInstalling(true);
    try {
      await installEvent.prompt();
      await installEvent.userChoice;
      setInstallEvent(null);
    } finally {
      setInstalling(false);
    }
  }

  if (!installEvent) return null;
  return (
    <button className="tc-install-app" type="button" onClick={() => { void install(); }} disabled={installing}>
      <Download size={16} />
      <span>{installing ? 'Abriendo…' : 'Instalar app'}</span>
    </button>
  );
}
