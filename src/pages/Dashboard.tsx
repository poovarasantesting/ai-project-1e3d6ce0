import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    // You could add authentication check here
    console.log("Dashboard loaded");
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button 
            variant="outline" 
            onClick={() => navigate("/login")}
          >
            Logout
          </Button>
        </header>
        
        <main>
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-semibold">Welcome to your dashboard</h2>
            <p className="text-gray-600">
              You have successfully logged in. This is your dashboard where you can manage your account.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}