import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]); // state me schools ka data store karenge
  const [loading, setLoading] = useState(true); // loading state dikhane ke liye

  // component mount hote hi API call karenge
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await fetch("/api/getSchools"); // backend API call
        const data = await res.json(); // JSON convert
        setSchools(data); // state me data daal diya
        setLoading(false);
      } catch (error) {
        console.error("Error fetching schools:", error);
        setLoading(false);
      }
    };
    fetchSchools();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading schools...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">All Schools</h1>

      {/* Grid layout for cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {schools.length > 0 ? (
          schools.map((school) => (
            <div
              key={school.id}
              className="border rounded-lg shadow hover:shadow-lg transition bg-white"
            >
              {/* Image */}
              <img
                src={school.image || "/schoolImages/default.jpg"} // agar db me path empty ho to default
                alt={school.name}
                className="w-full h-40 object-cover rounded-t-lg"
              />

              {/* Card Content */}
              <div className="p-4">
                <h2 className="text-lg font-bold text-black">{school.name}</h2>
                <p className="text-gray-600">{school.address}</p>
                <p className="text-gray-800 font-medium">{school.city}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full">No schools found</p>
        )}
      </div>
    </div>
  );
}
