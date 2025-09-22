import React from 'react'

const Kandam = () => {
  const kandams = [
    { number: 1, title: "General Kandam", description: "Basic life information" },
    { number: 2, title: "Family Kandam", description: "Family and wealth matters" },
    { number: 3, title: "Sibling Kandam", description: "Brothers and sisters" },
    // Add more kandams
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">16 Kandams</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kandams.map((kandam) => (
            <div key={kandam.number} className="bg-card p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Kandam {kandam.number}</h3>
              <h4 className="text-primary font-medium mb-2">{kandam.title}</h4>
              <p className="text-sm text-muted-foreground">{kandam.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Kandam;