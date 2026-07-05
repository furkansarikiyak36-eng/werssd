import Link from 'next/link';

const appName = process.env.NEXT_PUBLIC_APP_NAME || 'SerenityKit';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 h-14 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex h-full max-w-screen-lg items-center justify-between px-4">
        <Link href="/browse" className="font-semibold tracking-tight text-brand">
          {appName}
        </Link>
        <div className="flex items-center gap-4 text-sm text-slate-300">
          <Link href="/browse" className="hover:text-white">Browse</Link>
          <Link href="/programs" className="hover:text-white">Programs</Link>
        </div>
      </nav>
    </header>
  );
}
