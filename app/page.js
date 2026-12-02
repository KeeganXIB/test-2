import Link from 'next/link';
import { LikeButton } from './like-button';

// Rendered on the server for every request, so this app needs a container.
export const dynamic = 'force-dynamic';

// Change this, commit and push to see a new version go through approval.
const VERSION = 'Version 1';

export default function Home() {
  return (
    <main>
      <h1>Server-rendered test app</h1>
      <p>{process.env.GREETING ?? 'GREETING is not set. Add it in the project settings.'}</p>
      <p>Rendered at {new Date().toISOString()}. Reload to see it change.</p>
      <LikeButton />
      <p>
        <Link href="/about">About</Link>
      </p>
      <footer>{VERSION}</footer>
    </main>
  );
}
