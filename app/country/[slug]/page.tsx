import Link from "next/link";

export default function CountryPage({ params }: { params: { slug: string } }) {
  const countryData: { [key: string]: any } = {
    india: {
      name: "India",
      capital: "New Delhi",
      population: "1.4 billion",
      description: "India is a country in South Asia known for its diverse culture, rich history, and rapidly growing economy.",
      language: "Hindi, English",
      currency: "Indian Rupee (INR)",
      flag: "🇮🇳",
    },
    china: {
      name: "China",
      capital: "Beijing",
      population: "1.4 billion",
      description: "China is the world's most populous country with a rich ancient civilization spanning thousands of years.",
      language: "Mandarin Chinese",
      currency: "Renminbi (CNY)",
      flag: "🇨🇳",
    },
    brazil: {
      name: "Brazil",
      capital: "Brasília",
      population: "215 million",
      description: "Brazil is the largest country in South America, famous for the Amazon rainforest.",
      language: "Portuguese",
      currency: "Brazilian Real (BRL)",
      flag: "🇧🇷",
    },
    usa: {
      name: "United States",
      capital: "Washington, D.C.",
      population: "331 million",
      description: "The United States is a country of 50 states covering North America.",
      language: "English",
      currency: "US Dollar (USD)",
      flag: "🇺🇸",
    },
    australia: {
      name: "Australia",
      capital: "Canberra",
      population: "25.7 million",
      description: "Australia is a country and continent surrounded by the Indian and Pacific oceans.",
      language: "English",
      currency: "Australian Dollar (AUD)",
      flag: "🇦🇺",
    },
    uk: {
      name: "United Kingdom",
      capital: "London",
      population: "67 million",
      description: "The United Kingdom is an island nation in northwestern Europe.",
      language: "English",
      currency: "Pound Sterling (GBP)",
      flag: "🇬🇧",
    },
  };

  const country = countryData[params.slug];

  if (!country) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-yellow-50 to-yellow-100">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-800">Country Not Found</h1>
          <Link
            href="/"
            className="inline-block rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-gray-900 transition hover:bg-yellow-400"
          >
            Return to Globe
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-yellow-100 to-white">
      <div className="relative z-10 px-8 py-12">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="group mb-8 inline-flex items-center gap-2 text-yellow-600 transition hover:text-yellow-700"
          >
            <svg
              className="h-5 w-5 transition-transform group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span className="font-semibold">Back to Globe</span>
          </Link>

          <div className="overflow-hidden rounded-3xl border border-yellow-300 bg-white shadow-2xl">
            <div className="border-b border-yellow-200 bg-gradient-to-r from-yellow-100 to-transparent p-8">
              <div className="flex items-center gap-4">
                <span className="text-6xl">{country.flag}</span>
                <div>
                  <h1 className="mb-2 text-5xl font-bold text-gray-800">
                    {country.name}
                  </h1>
                </div>
              </div>
            </div>

            <div className="grid gap-4 p-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-yellow-700">
                  Capital
                </h3>
                <p className="text-2xl font-bold text-gray-800">
                  {country.capital}
                </p>
              </div>

              <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-yellow-700">
                  Population
                </h3>
                <p className="text-2xl font-bold text-gray-800">
                  {country.population}
                </p>
              </div>

              <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-yellow-700">
                  Language
                </h3>
                <p className="text-2xl font-bold text-gray-800">
                  {country.language}
                </p>
              </div>

              <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-yellow-700">
                  Currency
                </h3>
                <p className="text-2xl font-bold text-gray-800">
                  {country.currency}
                </p>
              </div>
            </div>

            <div className="p-8">
              <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6">
                <h2 className="mb-4 text-2xl font-bold text-yellow-700">
                  About {country.name}
                </h2>
                <p className="leading-relaxed text-gray-700">
                  {country.description}
                </p>
              </div>
            </div>

            <div className="border-t border-yellow-200 p-8 text-center">
              <Link
                href="/"
                className="inline-block rounded-lg bg-yellow-500 px-8 py-3 font-semibold text-gray-900 shadow-lg transition hover:bg-yellow-400"
              >
                Explore More Countries
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}