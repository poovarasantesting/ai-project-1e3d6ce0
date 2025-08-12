import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  
  return (
    <div className="w-full max-w-4xl p-6 bg-white rounded-lg shadow-md dark:bg-gray-800">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Button variant="outline" onClick={() => navigate("/")}>Logout</Button>
      </div>
      <div className="p-6 border rounded-lg dark:border-gray-700 mb-6">
        <h2 className="text-xl font-semibold mb-4">Welcome to your dashboard!</h2>
        <p className="text-gray-600 dark:text-gray-400">
          You've successfully logged in. This is your personal dashboard where you can manage your account and settings.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-lg dark:border-gray-700">
          <h3 className="text-lg font-medium mb-2">Recent Activity</h3>
          <p className="text-sm text-gray-500">No recent activity to show</p>
        </div>
        <div className="p-4 border rounded-lg dark:border-gray-700">
          <h3 className="text-lg font-medium mb-2">Notifications</h3>
          <p className="text-sm text-gray-500">You have no new notifications</p>
        </div>
      </div>
    </div>
  );
}