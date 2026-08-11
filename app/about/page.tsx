// const Aboutpage = () => {
//   return (
//     <div>
//       About page
//     </div>
//   )
// }
// export default Aboutpage

export default function Aboutpage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-100 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="bg-white/90 border border-slate-200 shadow-xl rounded-3xl p-8 sm:p-12">
          <div className="space-y-6">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                About this blog
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900">
                Welcome to your tech blog destination
              </h1>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                This website is built for readers, creators, and curious minds
                who want to explore fresh ideas, tutorials, and real stories
                from the world of web development and modern technology.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-3">
                  What this blog does
                </h2>
                <p className="text-slate-600 leading-7">
                  Share articles on web design, coding tips, project ideas, and
                  the latest web tools. Find content that helps you learn faster
                  and build smarter.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-3">
                  What you can do
                </h2>
                <ul className="space-y-3 text-slate-600 leading-7">
                  <li>• Browse posts by topic and discover new tutorials.</li>
                  <li>• Search for ideas that match your next project.</li>
                  <li>• Read author insights, tips, and examples.</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-3">
                  How to contact us
                </h2>
                <p className="text-slate-600 leading-7">
                  Reach out anytime with questions, feedback, or collaboration
                  ideas. We love hearing from readers and building better
                  content together.
                </p>
                <div className="mt-4 space-y-2 text-slate-700">
                  <p>
                    Email:{" "}
                    <span className="font-medium text-slate-900">
                      blog@yourblog.com
                    </span>
                  </p>
                  <p>
                    Support:{" "}
                    <span className="font-medium text-slate-900">
                      support@yourblog.com
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-linear-to-r from-blue-600 to-cyan-500 p-8 text-white shadow-xl">
              <h2 className="text-3xl font-bold">Why follow this blog?</h2>
              <p className="mt-4 text-lg leading-8 text-slate-100">
                Whether you are learning a new framework, building your first
                website, or staying updated with web development trends, this
                blog is your friendly guide for useful content, practical
                tutorials, and project-ready inspiration.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="font-semibold">Fresh articles</p>
                  <p className="mt-2 text-sm text-slate-100">
                    Regular posts on JavaScript, Next.js, UI design, and
                    performance best practices.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="font-semibold">Easy navigation</p>
                  <p className="mt-2 text-sm text-slate-100">
                    Search, browse, and discover the posts that matter to you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
