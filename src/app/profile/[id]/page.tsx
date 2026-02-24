export default async function Profile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  // ✅ unwrap params FIRST
  const { id } = await params;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">

      <div className="bg-white p-10 rounded-xl shadow-xl w-[400px] text-center space-y-4">

        <h1 className="text-3xl font-bold text-gray-800">
          Profile Page
        </h1>

        <p className="text-gray-600">User ID</p>

        <span className="inline-block px-4 py-2 bg-orange-400 rounded font-semibold text-black">
          {id}
        </span>

      </div>

    </div>
  );
}   