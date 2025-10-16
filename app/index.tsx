import { useContext } from "react";
import {
  Image,
  Linking,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ThemeContext } from "../components/context/ThemeContext";

export default function Home() {
  const { theme } = useContext(ThemeContext); // Only need theme, toggle is in _layout
  const isDark = theme === "dark";

  // Enhanced theme colors with beautiful blue accents
  const themeStyles = {
    background: isDark ? "#0a0a0a" : "#f8fafc",
    surface: isDark ? "#1a1a1a" : "#ffffff",
    card: isDark ? "#1f2937" : "#ffffff",
    textPrimary: isDark ? "#f9fafb" : "#1f2937",
    textSecondary: isDark ? "#9ca3af" : "#6b7280",
    textAccent: isDark ? "#60a5fa" : "#2563eb",
    buttonBg: isDark ? "#3b82f6" : "#2563eb",
    border: isDark ? "#374151" : "#e5e7eb",
    borderAccent: isDark ? "#60a5fa" : "#2563eb",
  };

  // Handle email opening with pre-filled message
  const handleEmail = async () => {
    const email = "your-email@gmail.com"; // Replace with your actual email
    const subject = "Portfolio Inquiry - Olateju Olamide";
    const body = "Hi Olateju,\n\nI'm interested in your services...";

    const url =
      Platform.OS === "ios"
        ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        : `mailto:${email}?subject=${subject}&body=${body}`;

    try {
      await Linking.openURL(url);
    } catch (error) {
      console.log("Error opening email:", error);
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: themeStyles.background,
      }}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          alignItems: "center",
          paddingBottom: 60, // Extra padding for navbar at bottom
          paddingHorizontal: 24,
          backgroundColor: themeStyles.background,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* --- HERO SECTION --- */}
        <View style={{ alignItems: "center", marginBottom: 48, width: "100%" }}>
          {/* Greeting */}
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              marginBottom: 8,
              color: themeStyles.textSecondary,
              textAlign: "center",
            }}
          >
            Hi there,
          </Text>

          {/* Name - Main heading */}
          <Text
            style={{
              fontSize: 32,
              fontWeight: "900",
              marginBottom: 12,
              color: themeStyles.textAccent,
              textAlign: "center",
              lineHeight: 36,
            }}
          >
            Olateju Olamide
          </Text>

          {/* Tagline */}
          <Text
            style={{
              fontSize: 16,
              textAlign: "center",
              marginBottom: 32,
              color: themeStyles.textSecondary,
              lineHeight: 24,
              paddingHorizontal: 20,
            }}
          >
            Building exceptional digital experiences with modern web & mobile
            technologies
          </Text>

          {/* Profile Image with enhanced styling */}
          <View
            style={{
              marginBottom: 24,
              padding: 4,
              borderRadius: 100,
              backgroundColor: themeStyles.card,
              borderWidth: 2,
              borderColor: themeStyles.borderAccent,
            }}
          >
            <Image
              source={require("../assets/images/teju.png")}
              style={{
                width: 120,
                height: 120,
                borderRadius: 60,
                borderWidth: 4,
                borderColor: themeStyles.borderAccent,
              }}
            />
          </View>

          {/* Title */}
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              marginBottom: 16,
              color: themeStyles.textAccent,
              textAlign: "center",
            }}
          >
            Full Stack Developer
          </Text>

          {/* Short bio with highlighted technologies */}
          <Text
            style={{
              fontSize: 14,
              lineHeight: 22,
              textAlign: "center",
              color: themeStyles.textSecondary,
              paddingHorizontal: 16,
            }}
          >
            Passionate about crafting scalable web and mobile apps with{" "}
            <Text style={{ color: themeStyles.textAccent, fontWeight: "600" }}>
              React, Next.js, Node.js
            </Text>{" "}
            &{" "}
            <Text style={{ color: themeStyles.textAccent, fontWeight: "600" }}>
              Laravel
            </Text>
          </Text>
        </View>

        {/* --- PRIMARY CTA BUTTON --- */}
        <TouchableOpacity
          onPress={handleEmail}
          style={{
            backgroundColor: themeStyles.buttonBg,
            paddingHorizontal: 32,
            paddingVertical: 16,
            borderRadius: 50,
            marginBottom: 40,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 5,
          }}
          activeOpacity={0.8}
        >
          <Text
            style={{
              color: "white",
              fontSize: 16,
              fontWeight: "700",
              textAlign: "center",
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            GET IN TOUCH
          </Text>
        </TouchableOpacity>

        {/* --- TECH STACK SECTION --- */}
        <View style={{ width: "100%", marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "800",
              textAlign: "center",
              marginBottom: 24,
              color: themeStyles.textPrimary,
            }}
          >
            TECH STACK
          </Text>

          {/* Tech Stack Card */}
          <View
            style={{
              backgroundColor: themeStyles.card,
              borderRadius: 20,
              padding: 24,
              borderWidth: 1,
              borderColor: themeStyles.borderAccent,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            {[
              {
                title: "Frontend",
                tech: "React • Next.js • TypeScript • Tailwind",
              },
              { title: "Backend", tech: "Node.js • Laravel • PHP • Express" },
              {
                title: "Database",
                tech: "PostgreSQL • MySQL • MongoDB • Redis",
              },
              { title: "DevOps", tech: "Docker • GitHub • Vercel • Linux" },
              { title: "AI/ML", tech: "Python • TensorFlow • OpenAI API" },
            ].map((item, idx) => (
              <View
                key={idx}
                style={{
                  marginBottom: 16,
                  paddingBottom: 16,
                  borderBottomWidth: idx < 4 ? 1 : 0,
                  borderBottomColor: themeStyles.border,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "700",
                    marginBottom: 6,
                    color: themeStyles.textAccent,
                  }}
                >
                  {item.title}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: themeStyles.textSecondary,
                    lineHeight: 20,
                  }}
                >
                  {item.tech}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* --- PROJECTS SECTION --- */}
        <View style={{ width: "100%" }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "800",
              textAlign: "center",
              marginBottom: 24,
              color: themeStyles.textPrimary,
            }}
          >
            RECENT WORK
          </Text>

          {/* Project Cards */}
          {[
            {
              title: "MamaCare",
              desc: "Full-Stack app for maternal health management with features such as jaundice detection using a custom made CV Model, BMI calculator, emergency contacts,pediatrician finder, lullabies, ai chatbot and an online store for mothers",
              tech: "React • Node.js • Tensorflow * FastAPI * Swagger UI *",
            },
            {
              title: "Linux Commands",
              desc: "Cross-platform mobile app for learning Linux and Shell commands(over 200+ plus commands)",
              tech: "React Native • Firebase",
            },
            {
              title: "CppCamp",
              desc: "An e-learning platform for learning the C++ Programming Language with features such as a full code editor, over 100 plus lessons, project ideas and access to popular repos on Github for hands-on learning",
              tech: "React  * Gemini Google API * Nodejs • Firebase • Supabase",
            },
            {
              title: "MarkDart",
              desc: "A web based markdown editor",
              tech: "React  * Nextjs * Tailwind * TypeScript",
            },
          ].map((project, idx) => (
            <View
              key={idx}
              style={{
                backgroundColor: themeStyles.card,
                borderRadius: 16,
                padding: 20,
                marginBottom: 16,
                borderWidth: 1,
                borderColor: themeStyles.border,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  marginBottom: 8,
                  color: themeStyles.textAccent,
                }}
              >
                {project.title}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginBottom: 12,
                  color: themeStyles.textSecondary,
                }}
              >
                {project.desc}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: themeStyles.textAccent,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                {project.tech}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
