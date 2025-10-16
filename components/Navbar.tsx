// ...existing code...
import { View, TouchableOpacity, Text } from "react-native";
import { Link, usePathname } from "expo-router";
import { Ionicons, Feather, MaterialIcons } from "@expo/vector-icons";

type Props = {
  theme: "light" | "dark";
};

export default function Navbar({ theme }: Props) {
  const path = usePathname();
  const isDark = theme === "dark";
  const iconColor = isDark ? "#f9fafb" : "#111827";

  const colorMap = {
    "/": "#3b82f6",
    "/about": "#22c55e",
    "/skills": "#eab308",
    "/contact": "#a855f7",
  } as const;

  const activeColor = colorMap[path as keyof typeof colorMap] ?? iconColor;

  return (
    <View
      className={`flex-row justify-around items-center mb-6 py-2 border-t ${
        isDark ? "border-gray-700 bg-gray-900" : "border-gray-300 bg-white"
      }`}
    >
      {/* Home */}
      <Link href={{ pathname: "/" }} asChild>
        <TouchableOpacity className="items-center">
          <Ionicons
            name="home-outline"
            size={26}
            color={path === "/" ? "#3b82f6" : iconColor}
          />
          <Text
            className={`text-xs ${
              path === "/"
                ? "text-blue-500 font-semibold"
                : isDark
                  ? "text-gray-300"
                  : "text-gray-700"
            }`}
          >
            Home
          </Text>
        </TouchableOpacity>
      </Link>

      {/* About */}
      <Link href={{ pathname: "/about" }} asChild>
        <TouchableOpacity className="items-center">
          <Ionicons
            name="person-circle-outline"
            size={26}
            color={path === "/about" ? "#22c55e" : iconColor}
          />
          <Text
            className={`text-xs ${
              path === "/about"
                ? "text-green-500 font-semibold"
                : isDark
                  ? "text-gray-300"
                  : "text-gray-700"
            }`}
          >
            About
          </Text>
        </TouchableOpacity>
      </Link>

      {/* Skills */}
      <Link href={{ pathname: "/skills" }} asChild>
        <TouchableOpacity className="items-center">
          <Feather
            name="tool"
            size={24}
            color={path === "/skills" ? "#eab308" : iconColor}
          />
          <Text
            className={`text-xs ${
              path === "/skills"
                ? "text-yellow-500 font-semibold"
                : isDark
                  ? "text-gray-300"
                  : "text-gray-700"
            }`}
          >
            Skills
          </Text>
        </TouchableOpacity>
      </Link>

      {/* Contact */}
      <Link href={{ pathname: "/contact" }} asChild>
        <TouchableOpacity className="items-center">
          <MaterialIcons
            name="alternate-email"
            size={25}
            color={path === "/contact" ? "#a855f7" : iconColor}
          />
          <Text
            className={`text-xs ${
              path === "/contact"
                ? "text-purple-500 font-semibold"
                : isDark
                  ? "text-gray-300"
                  : "text-gray-700"
            }`}
          >
            Contact
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
// ...existing code...
