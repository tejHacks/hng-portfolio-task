import { TouchableOpacity, View, Text } from "react-native";
import { Feather } from "@expo/vector-icons";

type Props = {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
};

// Renamed from ThemeToggle to AppHeader
export default function AppHeader({ theme, setTheme }: Props) {
  const isDark = theme === "dark";

  // Header/Text styles
  const bgColor = isDark ? "bg-black" : "bg-white";
  const borderColor = isDark ? "border-gray-800" : "border-gray-200";
  // Text color (using the blue accent you preferred)
  const accentColor = isDark ? "text-blue-400" : "text-blue-700";

  // Theme Toggle specific styles
  const iconColor = isDark ? "#facc15" : "#111827"; // Amber for Sun, dark gray for Moon
  const buttonBg = isDark ? "bg-gray-900" : "bg-gray-100";

  return (
    // Header Container: w-full, flex-row (horizontal), justify-between (left/right alignment)
    <View
      className={`w-full flex-row pt-10 justify-between items-center px-6 py-4 border-b ${borderColor} ${bgColor}`}
    >
      {/* --- LEFT SIDE: Portfolio Text --- */}
      <Text className={`text-xl font-extrabold ${accentColor}`}>Portfolio</Text>

      {/* --- RIGHT SIDE: Theme Toggle Button --- */}
      <TouchableOpacity
        onPress={() => setTheme(isDark ? "light" : "dark")}
        activeOpacity={0.7}
        className={`p-2 rounded-full ${buttonBg}`}
      >
        <Feather name={isDark ? "sun" : "moon"} size={24} color={iconColor} />
      </TouchableOpacity>
    </View>
  );
}
