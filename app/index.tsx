import { AuthProvider } from "@/context/AuthContext";
import { HomeScreen } from "./(screens)/homeScreen";

export default function Index() {
  return (
    <AuthProvider>
      <HomeScreen/>
    </AuthProvider>
  );
}
