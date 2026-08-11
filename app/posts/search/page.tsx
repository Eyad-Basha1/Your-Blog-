import SearchPostInput from "@/components/SearchPostInput/SearchPostInput";

const SearchPage = () => {
  return (
    <main className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="bg-white/95 border border-slate-200 shadow-xl rounded-3xl p-10 sm:p-14">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
              Search the blog
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold text-slate-900">
              Find posts, tutorials, and ideas fast
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Use the search field below to explore articles across web
              development, design tips, project guidance, and more.
            </p>
          </div>

          <div className="mt-10">
            <SearchPostInput />
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Quick results
              </h2>
              <p className="text-slate-600 leading-7">
                Search by keywords and discover matching posts immediately.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Browse topics
              </h2>
              <p className="text-slate-600 leading-7">
                Explore content across development, tools, tutorials, and blog
                insights.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Stay updated
              </h2>
              <p className="text-slate-600 leading-7">
                Find fresh posts and inspiration for your next project in one
                place.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default SearchPage;
