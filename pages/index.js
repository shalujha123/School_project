import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-4">School Management</h1>
      <div className="space-x-4">
        <Link href="/addSchool" className="text-blue-500 underline">
          Add School
        </Link>
        <Link href="/showSchools" className="text-green-500 underline">
          Show Schools
        </Link>
      </div>
    </div>
  );
}
