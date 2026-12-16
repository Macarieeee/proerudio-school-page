const StatsSection = () => {
  const stats = [
    { number: "2011", label: "Centru de pregătire Cambridge" },
    { number: "2024", label: "GOLD Preparation Centre" },
    { number: "10", label: "Cursanți maximum în grupă" },
    { number: "4-19", label: "Ani, cursuri pentru copii și adolescenți" },
  ];

  return (
    <section className="py-12 -mt-20 relative z-20">
      <div className="container mx-auto px-4">
        <div className="bg-primary rounded-2xl shadow-2xl p-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8" aria-label="Date despre Pro Erudio">
            {stats.map(stat => (
              <div key={stat.label} className="flex flex-col text-center">
                <dt className="order-last text-primary-foreground/80 font-medium">
                  {stat.label}
                </dt>
                <dd className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-2">
                  {stat.number}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
