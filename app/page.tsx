import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50/30 to-white">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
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
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl lg:text-8xl">
            Maven AGI At Your Service.
          </h1>
          <p className="mt-8 text-xl leading-8 text-gray-600 sm:text-2xl lg:text-3xl">
            Enterprise AI that delivers the experience your customers deserve at every touchpoint.
          </p>
          <div className="mt-12 flex items-center justify-center gap-6">
            <a
              href="https://mavenagi.com"
              className="rounded-full bg-purple-600 px-10 py-5 text-lg font-semibold text-white shadow-lg transition-all hover:bg-purple-700 hover:shadow-xl"
            >
              Book a Demo
            </a>
          </div>
        </div>
      </section>

      {/* Performance Statistics Proof Bar */}
      <section className="border-y border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 sm:text-5xl">93%</div>
              <div className="mt-2 text-sm font-medium text-gray-600 sm:text-base">
                Customer queries answered autonomously
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 sm:text-5xl">10x</div>
              <div className="mt-2 text-sm font-medium text-gray-600 sm:text-base">
                Faster resolution time
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 sm:text-5xl">-60%</div>
              <div className="mt-2 text-sm font-medium text-gray-600 sm:text-base">
                Response time reduction
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 sm:text-5xl">$50M</div>
              <div className="mt-2 text-sm font-medium text-gray-600 sm:text-base">
                Raised to fuel our vision
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            AI for Modern Customer Experience
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl">
            Effortless support at scale. Maven transforms customer experience from a cost center into a growth driver.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 transition-all hover:shadow-xl">
              <div className="mb-4 inline-flex rounded-lg bg-purple-100 p-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Enterprise Scalability</h3>
              <p className="mt-3 text-gray-600">
                Our platform plugs into your tools, powers AI agents across every channel, and scales in days, not quarters.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 transition-all hover:shadow-xl">
              <div className="mb-4 inline-flex rounded-lg bg-purple-100 p-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Integration-First</h3>
              <p className="mt-3 text-gray-600">
                100+ prebuilt connectors and a graph-of-record to unify data across your entire enterprise.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 transition-all hover:shadow-xl">
              <div className="mb-4 inline-flex rounded-lg bg-purple-100 p-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Agent Designer</h3>
              <p className="mt-3 text-gray-600">
                Build, test, and manage AI workflows with our operating console—no code required.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 transition-all hover:shadow-xl">
              <div className="mb-4 inline-flex rounded-lg bg-purple-100 p-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">LLM-Agnostic</h3>
              <p className="mt-3 text-gray-600">
                We continuously evaluate and optimize across models (OpenAI, Anthropic, DeepSeek) so you don't have to.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 transition-all hover:shadow-xl">
              <div className="mb-4 inline-flex rounded-lg bg-purple-100 p-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Data & Insights</h3>
              <p className="mt-3 text-gray-600">
                Turn every conversation into clarity with ROI and sentiment tracking across all touchpoints.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-gray-200 transition-all hover:shadow-xl">
              <div className="mb-4 inline-flex rounded-lg bg-purple-100 p-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">Trust & Compliance</h3>
              <p className="mt-3 text-gray-600">
                Enterprise-grade certifications (SOC 2, GDPR, ISO 27001) to protect customer data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-purple-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Trusted by Leading Companies
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              See how Maven AGI transforms customer experience for innovative enterprises.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-6xl gap-8 lg:grid-cols-2">
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <div className="flex items-start">
                <svg className="h-8 w-8 flex-shrink-0 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <blockquote className="mt-4">
                <p className="text-lg leading-7 text-gray-700">
                  "Training our old chatbot took hundreds of hours. Maven learned the answers from the moment it integrated with our systems."
                </p>
              </blockquote>
              <div className="mt-6">
                <p className="font-semibold text-gray-900">Anthony Skilton</p>
                <p className="text-sm text-gray-600">Ops & Systems Manager</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <div className="flex items-start">
                <svg className="h-8 w-8 flex-shrink-0 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <blockquote className="mt-4">
                <p className="text-lg leading-7 text-gray-700">
                  "Customer support is often a tradeoff between quality, speed, and cost. But with Maven, we don't have to compromise."
                </p>
              </blockquote>
              <div className="mt-6">
                <p className="font-semibold text-gray-900">Jeff Ho</p>
                <p className="text-sm text-gray-600">VP of Operations</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <div className="flex items-start">
                <svg className="h-8 w-8 flex-shrink-0 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <blockquote className="mt-4">
                <p className="text-lg leading-7 text-gray-700">
                  "Just one week into the trial, rep solves per hour increased 25%."
                </p>
              </blockquote>
              <div className="mt-6">
                <p className="font-semibold text-gray-900">David Doyle</p>
                <p className="text-sm text-gray-600">Head of Support</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <div className="flex items-start">
                <svg className="h-8 w-8 flex-shrink-0 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <blockquote className="mt-4">
                <p className="text-lg leading-7 text-gray-700">
                  "With Maven's attribution for knowledge and actions, we no longer have to guess how an answer was constructed."
                </p>
              </blockquote>
              <div className="mt-6">
                <p className="font-semibold text-gray-900">Jim Kohl</p>
                <p className="text-sm text-gray-600">Head of Service Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Ecosystem */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by Innovative Enterprises
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Join leading companies leveraging Maven AGI to transform their customer experience.
          </p>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 opacity-60 grayscale">
          <div className="text-2xl font-bold text-gray-700">Rho</div>
          <div className="text-2xl font-bold text-gray-700">Thumbtack</div>
          <div className="text-2xl font-bold text-gray-700">ClickUp</div>
          <div className="text-2xl font-bold text-gray-700">Papaya Pay</div>
          <div className="text-2xl font-bold text-gray-700">Mastermind</div>
          <div className="text-2xl font-bold text-gray-700">Check</div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-purple-600 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to transform your customer experience?
          </h2>
          <p className="mt-6 text-xl leading-8 text-purple-100">
            See how Maven AGI can help your enterprise deliver exceptional support at scale.
          </p>
          <div className="mt-10 flex items-center justify-center gap-6">
            <a
              href="https://mavenagi.com"
              className="rounded-full bg-white px-10 py-5 text-lg font-semibold text-purple-600 shadow-lg transition-all hover:bg-purple-50 hover:shadow-xl"
            >
              Book a Demo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
