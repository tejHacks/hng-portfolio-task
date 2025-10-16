import "../global.css";
import { Stack } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
// IMPORT THE NEW COMPONENT
import AppHeader from "../components/AppHeader"; 
import Navbar from "../components/Navbar";
import { ThemeContext, ThemeType } from "../components/context/ThemeContext";

export default function RootLayout() {
  const [theme, setTheme] = useState<ThemeType>("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {/* Use bg-black for a true dark mode experience */}
      <View className={`flex-1 ${theme === "light" ? "bg-white" : "bg-black"}`}>
        
        {/* The new AppHeader sits at the very top of the app content */}
        <AppHeader theme={theme} setTheme={setTheme} /> 

        {/* Main content fills space between the header and navbar */}
        <View className="flex-1">
          <Stack screenOptions={{ headerShown: false }} />
        </View>

        {/* Navbar pinned at the bottom */}
        <Navbar theme={theme} />
      </View>
    </ThemeContext.Provider>
  );
}