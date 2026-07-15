import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 text-white">
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-6xl font-bold">
          Unified QR Platform
        </h1>

        <p className="mt-6 text-xl text-gray-200">
          Enterprise Digital Identity & Smart QR Management System
        </p>

        <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-300">
          Create, Manage, Customize and Track Static & Dynamic QR Codes
          with a modern cloud-based platform.
        </p>

      <div className="mt-10 flex justify-center gap-6">
  <Link
    href="/signup"
    className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
  >
    Get Started
  </Link>

  <Link
    href="/login"
    className="border border-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition"
  >
    Sign In
  </Link>
</div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-center mb-12">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white text-black rounded-xl p-6">
            <h3 className="text-xl font-bold">Static QR</h3>
            <p className="mt-2">
              Generate website, email, phone, WiFi and UPI QR Codes.
            </p>
          </div>

          <div className="bg-white text-black rounded-xl p-6">
            <h3 className="text-xl font-bold">Dynamic QR</h3>
            <p className="mt-2">
              Update QR destinations anytime without changing the QR image.
            </p>
          </div>

          <div className="bg-white text-black rounded-xl p-6">
            <h3 className="text-xl font-bold">Analytics</h3>
            <p className="mt-2">
              Track scans, devices, browsers and user activity.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}