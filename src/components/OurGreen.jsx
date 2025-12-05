import React from "react";

const OurGreen = ({ experts }) => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <header className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Meet Our Green Experts
        </h2>
        <p className="mt-2 text-gray-600">
          Plant care pros who love sharing hands-on tips and sustainable
          practices.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {experts?.map((e, i) => (
          <article
            key={i}
            className="bg-white rounded-2xl shadow-md p-5 flex flex-col items-center text-center transform hover:-translate-y-2 transition-all duration-200"
          >
            <div className="w-36 h-36 rounded-full overflow-hidden mb-4 flex-shrink-0">
              <img
                src={e.img}
                alt={e.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <h3 className="text-lg font-semibold">{e.name}</h3>
            <p className="text-sm text-green-700 font-medium mt-1">{e.title}</p>
            <p className="text-sm text-gray-600 mt-3">{e.bio}</p>

            <div className="mt-4 flex gap-2">
              <button
                className="px-3 py-1 rounded-full border border-green-200 text-green-700 text-sm hover:bg-green-50"
                onClick={() =>
                  alert(`${e.name} — Contact feature not implemented in demo.`)
                }
              >
                Contact
              </button>

              <button
                className="px-3 py-1 rounded-full bg-green-700 text-white text-sm hover:opacity-90"
                onClick={() =>
                  alert(
                    `${e.name} — View profile feature not implemented in demo.`
                  )
                }
              >
                View profile
              </button>
            </div>
          </article>
        ))}
      </div>

      <footer className="mt-8 text-center text-sm text-gray-500">
        {/* Notes for implementer: replace EXPERTS array, or pass `experts` prop. */}
        Tip: pass an `experts` prop to customize cards or replace the `img`
        fields with your portraits.
      </footer>
    </section>
  );
};

export default OurGreen;
