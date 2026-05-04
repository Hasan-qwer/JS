import "./globals.css";

export const metadata = {
  title: "MyApp — Sign Up",
  description: "Create your account",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
