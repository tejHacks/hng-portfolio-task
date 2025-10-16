import { TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";

type Props = {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
};

export default function ThemeToggle({ theme, setTheme }: Props) {
  const isDark = theme === "dark";

  return (
    <TouchableOpacity
      onPress={() => setTheme(isDark ? "light" : "dark")}
      activeOpacity={0.7}
      className="p-2 rounded-full"
    >
      <Feather
        name={isDark ? "sun" : "moon"}
        size={22}
        color={isDark ? "#facc15" : "#111827"}
      />
    </TouchableOpacity>
  );
}
