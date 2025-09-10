import { useUser } from "@clerk/clerk-react";

export default function Dashboard() {
  const { user } = useUser(); // ✅ inside component
  return <div>Welcome {user?.emailAddresses[0].emailAddress}</div>;
}
