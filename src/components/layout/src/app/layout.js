// src/app/layout.js
import './globals.css';

export const metadata = {
  title: 'Beast11 - Fantasy Sports Platform',
  description: 'Play fantasy cricket, football and win real cash prizes.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}