import { Tabs } from "expo-router";
import Entypo from '@expo/vector-icons/Entypo';

export default function RootLayout() {
  return (  
  <Tabs screenOptions={{tabBarActiveTintColor:"coral"}}>
    <Entypo name="home" size={24} color="black" />

    <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, }) => <Entypo name="home" size={24} color={color} /> }} />
        <Tabs.Screen name="login" options={{ title: "Login" }} />

  </Tabs>
  );
}