import './globals.css';

export const metadata = {
  title: 'पत्र | Agentic',
  description: 'एक भावनात्मक पत्र'
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
