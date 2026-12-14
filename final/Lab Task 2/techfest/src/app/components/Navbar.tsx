import Link from 'next/link';

const Navbar = () => {
    return (
        <div className="bg-slate-50 text-slate-900">

            <nav className="bg-slate-900 px-6 py-4 text-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <Link href="/techfest" className="text-xl font-bold">
                    AIUB <span className="text-sky-400">TECH FEST 2026</span>
                </Link>

                <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
                    <Link
                    href="/techfest"
                    className="transition hover:text-sky-400"
                    >
                    Home
                    </Link>

                    <Link
                    href="/techfest/events"
                    className="transition hover:text-sky-400"
                    >
                    Events
                    </Link>

                    <Link
                    href="/techfest/register"
                    className="rounded-lg bg-blue-600 px-4 py-2 transition hover:bg-blue-700"
                    >
                    Register
                    </Link>
                </div>

                </div>
            </nav>
        </div>
    );
};

export default Navbar;