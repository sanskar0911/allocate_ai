import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-800">
      <Card className="w-full max-w-md rounded-2xl shadow-2xl">
        <CardContent className="p-8 space-y-6">
          <h2 className="text-2xl font-bold text-center">Student Login</h2>

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <Button className="w-full py-3 text-lg rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90">
            Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
