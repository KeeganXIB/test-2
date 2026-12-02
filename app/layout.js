import './style.css';

export const metadata = {
  title: 'Test Server App',
  description: 'A small server-rendered site for testing container deployments.',
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  );
}
