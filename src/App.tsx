

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Lightning Fast",
    description:
      "Deployed on edge infrastructure worldwide. Sub-100ms response times so your users never wait.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. End-to-end encryption, SSO, and granular role-based access controls.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Powerful Analytics",
    description:
      "Real-time dashboards and custom reports. Turn raw data into decisions your team can act on.",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "€0",
    description: "Perfect om te starten en de basis van Launchly te ontdekken.",
    cta: "Start gratis",
    featured: false,
  },
  {
    name: "Pro",
    price: "€29",
    description: "Voor teams die sneller willen schalen met geavanceerde workflows.",
    cta: "Kies Pro",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Op aanvraag",
    description: "Maatwerk voor grote organisaties met security- en supportvereisten.",
    cta: "Contact sales",
    featured: false,
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navigation */}
      <header className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-indigo-600">Launchly</span>
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#docs" className="hover:text-gray-900 transition-colors">Docs</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#login" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
              Log in
            </a>
            <a
              href="#signup"
              className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Get started
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-28 px-6 text-center bg-gradient-to-b from-indigo-50/60 to-white">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block mb-4 text-xs font-semibold tracking-widest text-indigo-500 uppercase bg-indigo-50 px-3 py-1 rounded-full">
            Now in public beta
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight mb-6">
            Ship faster.<br />
            <span className="text-indigo-600">Scale effortlessly.</span>
          </h1>
          <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto leading-relaxed">
            Launchly gives your team the tools to build, deploy, and grow — all in one platform. No glue code, no guesswork.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#signup"
              className="bg-indigo-600 text-white px-7 py-3.5 rounded-xl text-base font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
            >
              Start for free
            </a>
            <a
              href="#demo"
              className="bg-white text-gray-700 px-7 py-3.5 rounded-xl text-base font-semibold border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Watch demo →
            </a>
          </div>
          <p className="mt-4 text-xs text-gray-400">No credit card required · Free up to 3 projects</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Everything you need to launch
            </h2>
            <p
              className="text-gray-500 text-center leading-relaxed max-w-xl mx-auto"
              style={{ textWrap: "balance", hyphens: "none" }}
            >
              One platform. Every tool your team needs from day one to scale.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-100 bg-white p-8 hover:shadow-xl hover:shadow-gray-100 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Transparante prijzen</h2>
            <div className="flex justify-center">
              <p
                className="w-fit text-gray-500 text-center leading-relaxed"
                style={{ textWrap: "balance", hyphens: "none" }}
              >
                Kies een plan dat past bij de fase van jouw team. Upgrade wanneer je groeit.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border bg-white p-8 transition-all duration-200 hover:shadow-xl hover:shadow-gray-100 hover:-translate-y-1 ${
                  plan.featured ? "border-indigo-200 shadow-lg shadow-indigo-100" : "border-gray-100"
                }`}
              >
                <p className="text-sm font-semibold text-indigo-600 mb-3">{plan.name}</p>
                <p className="text-4xl font-extrabold tracking-tight mb-4">{plan.price}</p>
                <p className="text-sm text-gray-500 leading-relaxed mb-8">{plan.description}</p>
                <a
                  href={plan.name === "Enterprise" ? "#contact" : "#signup"}
                  className={`inline-flex items-center justify-center w-full rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                    plan.featured
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Launchly, Inc. All rights reserved.
      </footer>
    </div>
  );
}
