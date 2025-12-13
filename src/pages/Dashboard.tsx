export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Only users in the <b>admin</b> group can see this page.
      </p>
    </div>
  );
}

