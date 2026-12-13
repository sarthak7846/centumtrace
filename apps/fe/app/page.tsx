import LandingPage from "@/components/LandingPage";
import { cookies } from "next/headers";

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  return (
    <LandingPage isAuthenticated={!!token}/>
  );
}
