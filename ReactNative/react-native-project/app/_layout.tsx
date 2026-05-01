import { AuthProvider } from "@/lib/auth-context";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

function RouteGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const{user}= useAuth()
  const segments = useSegments()

  useEffect(() => {
    const inAuthGroup = segments[0] === "auth"
    if (!user &&!inAuthGroup) {else if(user && inAuthGroup )
      const timeout = setTimeout(() => {
        router.replace("/auth");
      }, 0);
      return () => clearTimeout(timeout);
    }
  }, [isAuth, router]); 

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <AuthProvider>
    <RouteGuard>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </RouteGuard>
    </AuthProvider>
  );
}
