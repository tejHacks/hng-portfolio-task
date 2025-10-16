import { Feather } from "@expo/vector-icons";
import { useContext, useEffect, useRef } from "react";
import { Animated, SafeAreaView, Text, View } from "react-native";
import { ThemeContext } from "../components/context/ThemeContext";

export default function Skills() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

  // Animation
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scrollY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 900,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const themeStyles = {
    background: isDark ? "#0a0a0a" : "#f8fafc",
    card: isDark ? "#1f2937" : "#ffffff",
    textPrimary: isDark ? "#f9fafb" : "#1f2937",
    textSecondary: isDark ? "#9ca3af" : "#6b7280",
    textAccent: isDark ? "#60a5fa" : "#2563eb",
    borderAccent: isDark ? "#60a5fa" : "#2563eb",
  };

  const skillCategories = [
    {
      title: "Front-End Development",
      icon: "monitor",
      skills: [
        "JavaScript",
        "React",
        "TypeScript",
        "Nextjs",
        "Vue.js",
        "Nativewind",
        "Tailwind CSS",
      ],
    },
    {
      title: "Version Control & Deployment",
      icon: "upload-cloud",
      skills: ["Git", "GitHub", "Vercel", "Netlify / GH Pages"],
    },
    {
      title: "Operating Systems & Terminal",
      icon: "terminal",
      skills: [
        "Ubuntu / Linux",
        "Kali / Parrot OS",
        "Bash / CLI",
        "Sysadmin Basics",
      ],
    },
    {
      title: "Back-End Development",
      icon: "server",
      skills: [
        "PHP",
        "Laravel (Routing, MVC)",
        "REST APIs",
        "Blade Templating",
        "Node.js",
      ],
    },
    {
      title: "Databases",
      icon: "database",
      skills: ["MySQL", "PostgreSQL", "SQLite", "MariaDB"],
    },
    {
      title: "DevOps & Tools",
      icon: "tool",
      skills: [
        "Docker",
        "Composer",
        "Artisan CLI",
        "Postman",
        "XAMPP",
        "VS Code",
      ],
    },
    {
      title: "Other Programming Languages",
      icon: "code",
      skills: ["Java", "C / C++", "Python"],
    },
  ];

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: themeStyles.background,
      }}
    >
      <Animated.ScrollView
        style={{
          flex: 1,
          opacity: fadeAnim,
        }}
        contentContainerStyle={{
          alignItems: "center",
          paddingBottom: 80,
          paddingHorizontal: 20,
        }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        {/* --- Header --- */}
        <Animated.View
          style={{
            marginTop: 24,
            marginBottom: 12,
            opacity: scrollY.interpolate({
              inputRange: [0, 200],
              outputRange: [1, 0.6],
              extrapolate: "clamp",
            }),
          }}
        >
          <Text
            style={{
              fontSize: 28,
              fontWeight: "900",
              color: themeStyles.textAccent,
              textAlign: "center",
            }}
          >
            My Skills
          </Text>
          <Text
            style={{
              fontSize: 16,
              textAlign: "center",
              color: themeStyles.textSecondary,
              marginTop: 6,
            }}
          >
            THE TOOLS THAT SHAPE MY SOFTWARE JOURNEY
          </Text>
        </Animated.View>

        {/* --- Skill Categories --- */}
        {skillCategories.map((category, index) => (
          <Animated.View
            key={index}
            style={{
              width: "100%",
              backgroundColor: themeStyles.card,
              borderRadius: 16,
              padding: 20,
              marginBottom: 18,
              borderWidth: 1,
              borderColor: themeStyles.borderAccent,
              opacity: scrollY.interpolate({
                inputRange: [index * 100, (index + 1) * 300],
                outputRange: [0.7, 1],
                extrapolate: "clamp",
              }),
              transform: [
                {
                  translateY: scrollY.interpolate({
                    inputRange: [index * 100, (index + 1) * 300],
                    outputRange: [20, 0],
                    extrapolate: "clamp",
                  }),
                },
              ],
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <Feather
                name={category.icon as any}
                size={20}
                color={themeStyles.textAccent}
                style={{ marginRight: 8 }}
              />
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  color: themeStyles.textPrimary,
                }}
              >
                {category.title}
              </Text>
            </View>

            {category.skills.map((skill, i) => (
              <View
                key={i}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <Text
                  style={{
                    color: themeStyles.textAccent,
                    marginRight: 8,
                    fontSize: 15,
                  }}
                >
                  •
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: themeStyles.textSecondary,
                    lineHeight: 20,
                    flex: 1,
                  }}
                >
                  {skill}
                </Text>
              </View>
            ))}
          </Animated.View>
        ))}
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
