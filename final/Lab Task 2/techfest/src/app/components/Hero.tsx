import Link from "next/link";

const Hero = () => {
    return (
        <div className="px-5 py-8 sm:px-6">
            <div className="mx-auto max-w-7xl rounded-2xl bg-linear-to-r from-blue-600 to-indigo-700 px-6 py-12 text-white sm:px-12 md:py-16">

                <p className="mb-4 text-sm font-medium text-blue-100">
                American International University-Bangladesh
                </p>

                <h1 className="text-4xl font-bold sm:text-5xl">
                AIUB Tech Fest 2026
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
                Join us for an exciting celebration of technology,
                innovation and creativity. Explore different events,
                participate in competitions and showcase your skills.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">

                <Link
                    href="/techfest/register"
                    className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                    Register Now
                </Link>

                <Link
                    href="/techfest/events"
                    className="rounded-lg border border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                    Explore Events
                </Link>

                </div>

            </div>
        </div>

    );
};

export default Hero;