import Link from 'next/link';

export default function About() {
  return (
    <main>
      <h1>About</h1>
      <p>This page is here to test navigation.</p>
      <Link href="/">Back home</Link>
    </main>
  );
}
