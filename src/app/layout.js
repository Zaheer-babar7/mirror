
export const metadata = {
  title: 'Mirroring Portal',
  description: 'Login, KYC, and mirrored work area',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial' }}>
        <div>
          {children}
        </div>
      </body>
    </html>
  );
}
