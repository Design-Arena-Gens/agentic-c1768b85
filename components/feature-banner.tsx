export function FeatureBanner() {
  const features = [
    {
      title: "Regenerative Materials",
      description:
        "We source GOTS-certified, regenerative fabrics from family-run mills across Italy, Portugal, and Japan."
    },
    {
      title: "Ethical Production",
      description:
        "Every piece is traced from fiber to final finish, ensuring livable wages and low-impact techniques."
    },
    {
      title: "Circular Care",
      description:
        "Complimentary repairs, resale support, and recycling pathways keep garments in rotation longer."
    }
  ];

  return (
    <section id="story" className="bg-brand-900 py-20 text-brand-50">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Our Process</p>
        <h2 className="mt-6 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Craftsmanship that honors the planet and the people who make your clothes.
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-3xl border border-brand-700/40 bg-brand-900/60 p-6 shadow-[0_20px_45px_-20px_rgba(15,5,35,0.55)]"
            >
              <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-3 text-sm text-brand-200">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
