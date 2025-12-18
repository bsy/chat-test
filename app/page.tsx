import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-purple-50">
      <main className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-12 flex justify-center">
            <Image
              src="https://www.mavenagi.com/assets/logos/official-mavenagi-logo-small.png"
              alt="Maven AGI Logo"
              width={600}
              height={101}
              className="h-12 w-auto sm:h-16"
              priority
            />
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl">
            AI Agents for Customer Experience
          </h1>
          <p className="mt-8 text-xl leading-8 text-gray-600 sm:text-2xl">
            Transform your customer support with intelligent AI agents that understand, engage, and resolve issues instantly.
          </p>
          <div className="mt-12 flex items-center justify-center gap-6">
            <a
              href="https://mavenagi.com"
              className="rounded-full bg-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:bg-purple-700 hover:shadow-xl"
            >
              Get Started
            </a>
            <a
              href="https://mavenagi.com"
              className="rounded-full border-2 border-purple-600 px-8 py-4 text-lg font-semibold text-purple-600 transition-all hover:bg-purple-50"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="mx-auto mt-32 max-w-5xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 shadow-lg transition-transform hover:scale-105">
              <div className="mb-4 inline-flex rounded-lg bg-purple-100 p-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Instant Responses</h3>
              <p className="mt-3 text-gray-600">
                Provide 24/7 support with AI agents that respond instantly to customer queries.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg transition-transform hover:scale-105">
              <div className="mb-4 inline-flex rounded-lg bg-purple-100 p-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Smart Understanding</h3>
              <p className="mt-3 text-gray-600">
                Advanced AI that understands context and intent for more meaningful interactions.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg transition-transform hover:scale-105">
              <div className="mb-4 inline-flex rounded-lg bg-purple-100 p-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Seamless Integration</h3>
              <p className="mt-3 text-gray-600">
                Easy integration with your existing systems and workflows.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-32 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Ready to transform your customer experience?
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Join leading companies using Maven AGI to deliver exceptional customer support.
          </p>
          <div className="mt-10">
            <a
              href="https://mavenagi.com"
              className="rounded-full bg-purple-600 px-10 py-5 text-lg font-semibold text-white shadow-lg transition-all hover:bg-purple-700 hover:shadow-xl"
            >
              Contact Us Today
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
