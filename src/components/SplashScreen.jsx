import { useEffect, useState } from 'react';

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 700);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <div className={`splash${visible ? '' : ' is-hidden'}`} aria-label="Loading First Bench">
      <img src="/first-bench-logo.png" alt="" />
      <span className="splash-progress" aria-hidden="true" />
    </div>
  );
}
