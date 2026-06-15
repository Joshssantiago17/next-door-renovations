export default function Home() {
  return (
  <main className="min-h-screen bg-white text-gray-900">
  <section className="bg-black text-white py-20 px-6 text-center">
  <img
    src="/logo.png"
    alt="Next Door Renovations"
    className="mx-auto mb-6 w-72"
  />
  <h1 className="text-5xl font-bold mb-4">
    Next Door Renovations NY
  </h1>
  <p className="text-xl mb-8">
    Quality Renovations, Repairs & Handyman Services
  </p>
  <p className="text-lg mb-6">
    Call or Text (518) 723-6789
</p>
  
 
  
  <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold">
  Request Free Estimate
  </button>
  </section>
  
  <section className="py-16 px-6 max-w-5xl mx-auto">
  <h2 className="text-3xl font-bold mb-6">
  Our Services
  </h2>
  
  <ul className="grid md:grid-cols-2 gap-4 text-lg">
  <li>✔ Flooring Installation</li>
  <li>✔ Drywall Repair</li>
  <li>✔ Interior & Exterior Painting</li>
  <li>✔ Trim Work</li>
  <li>✔ Door Installation</li>
  <li>✔ Light Electrical</li>
  <li>✔ Property Maintenance</li>
  <li>✔ General Handyman Services</li>
  </ul>
  </section>
  
  <section className="bg-gray-100 py-16 px-6">
  <div className="max-w-5xl mx-auto">
  <h2 className="text-3xl font-bold mb-6">
  Areas We Serve
  </h2>
  
  <p className="text-lg">
  Rotterdam • Schenectady • Albany • Saratoga •
  East Greenbush and surrounding areas.
  </p>
  </div>
  </section>
  
  <section className="py-16 px-6 text-center">
  <h2 className="text-3xl font-bold mb-4">
  Contact Us
  </h2>
  
  <p className="text-lg">
  Call today for a free estimate.
  </p>
  
  <p className="font-bold text-xl mt-4">
  Next Door Renovations NY
  </p>
  </section>
  </main>
  );
  }