import { Feather } from "@expo/vector-icons";
import { useContext, useEffect, useRef } from "react";
import { Animated, Image, SafeAreaView, Text, View } from "react-native";
import { ThemeContext } from "../components/context/ThemeContext";

export default function About() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === "dark";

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
    border: isDark ? "#374151" : "#e5e7eb",
    borderAccent: isDark ? "#60a5fa" : "#2563eb",
  };

  const experiences = [
    {
      role: "Lead Full Stack Developer",
      company: "Mamacare",
      date: "Mar 2025 – Present",
    },
    {
      role: "Lead Frontend Engineer",
      company: "Exodox",
      date: "August 2025 – Present",
    },
    {
      role: "Lead (Achievers University)",
      company: "ATC Africa",
      date: "Feb 2025 – Dec 2025",
    },
    { role: "Developer Intern", company: "MTTI", date: "Jun 2024 – Nov 2024" },
    { role: "Web Developer", company: "NTECH", date: "Jun 2022 – Nov 2022" },
    {
      role: "Freelance Full Stack Developer",
      company: "Self-Employed",
      date: "2021 – Present",
    },
    {
      role: "Web Dev Trainer",
      company: "Leadership Academy",
      date: "Jan 2020 – Nov 2021",
    },
  ];

  const education = [
    {
      degree: "BSc Computer Science",
      school: "Achievers University",
      date: "Nov 2021 – Jun 2025",
    },
  ];

  const skills = [
    {
      title: "Web Development",
      tech: "React • Next.js • Node.js • Laravel • PHP • Tailwind CSS • TypeScript",
    },
    {
      title: "AI / Machine Learning",
      tech: "Python • TensorFlow • OpenAI API • Data Science • NLP",
    },
    {
      title: "Technical Writing",
      tech: "Documentation • Tutorials • Dev Blogs • Clear, Engaging Explanations",
    },
  ];

  const hobbies = [
    "Coding & Tinkering: backend logic and dev tools",
    "Bible Study: rooted in purpose and values",
    "Reading: history, philosophy, and technical books",
    "Chess & Logic Puzzles: deep strategy and clarity of thought",
    "Basketball & Gaming: mental reset, physical energy",
    "Art & Anime: creativity meets discipline",
    "Linux & CLI: minimalism, focus, and power",
    "Security Concepts: ethical hacking, systems design",
    "Poetry & Writing: reflection and storytelling",
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeStyles.background }}>
      <Animated.ScrollView
        style={{ flex: 1, opacity: fadeAnim }}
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
        {/* Header */}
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
            About Me
          </Text>
          <Text
            style={{
              fontSize: 16,
              textAlign: "center",
              color: themeStyles.textSecondary,
              marginTop: 6,
            }}
          >
            The mind, the craft, and the curiosity behind the code
          </Text>
        </Animated.View>

        {/* Profile Picture */}
        <Animated.View
          style={{
            justifyContent: "center",
            marginVertical: 25,
            transform: [
              {
                scale: scrollY.interpolate({
                  inputRange: [0, 300],
                  outputRange: [1, 0.95],
                  extrapolate: "clamp",
                }),
              },
            ],
          }}
        >
          <Image
            source={require("../assets/images/teju.png")}
            style={{
              width: 120,
              height: 120,
              borderRadius: 80,
              borderWidth: 3,
              borderColor: themeStyles.borderAccent,
            }}
          />
        </Animated.View>

        {/* Bio */}
        <Animated.View
          style={{
            backgroundColor: themeStyles.card,
            borderRadius: 16,
            padding: 24,
            marginBottom: 32,
            borderWidth: 1,
            borderColor: themeStyles.border,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: themeStyles.textAccent,
              marginBottom: 8,
            }}
          >
            Hey, I’m Olateju Olamide Emmanuel.
          </Text>
          <Text
            style={{
              fontSize: 15,
              lineHeight: 24,
              color: themeStyles.textSecondary,
              marginBottom: 8,
            }}
          >
            I&apos;m a full-stack developer and Computer Scientist with a deep
            passion for creating scalable web and mobile applications and a
            growing curiosity for artificial intelligence and technical writing.
          </Text>
          <Text
            style={{
              fontSize: 15,
              lineHeight: 24,
              color: themeStyles.textSecondary,
            }}
          >
            Rooted in clean architecture and strong engineering principles, I
            love building software that balances performance, clarity, and
            beauty. From designing APIs and structuring databases to crafting
            smooth UI flows, I think in systems, not just syntax.
          </Text>
        </Animated.View>

        {/* Work Experience */}
        <Animated.View style={{ width: "100%", marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 22,
              fontWeight: "800",
              textAlign: "center",
              color: themeStyles.textPrimary,
              marginBottom: 16,
            }}
          >
            Work Experience
          </Text>
          {experiences.map((item, i) => (
            <View
              key={i}
              style={{
                backgroundColor: themeStyles.card,
                borderRadius: 14,
                padding: 18,
                marginBottom: 12,
                borderWidth: 1,
                borderColor: themeStyles.borderAccent,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Feather
                name="briefcase"
                size={20}
                color={themeStyles.textAccent}
                style={{ marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700",
                    color: themeStyles.textPrimary,
                  }}
                >
                  {item.role} — {item.company}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: themeStyles.textSecondary,
                    marginTop: 4,
                  }}
                >
                  {item.date}
                </Text>
              </View>
            </View>
          ))}
        </Animated.View>

        {/* Education */}
        <Animated.View style={{ width: "100%", marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 22,
              fontWeight: "800",
              textAlign: "center",
              color: themeStyles.textPrimary,
              marginBottom: 16,
            }}
          >
            Education
          </Text>
          {education.map((edu, i) => (
            <View
              key={i}
              style={{
                backgroundColor: themeStyles.card,
                borderRadius: 14,
                padding: 18,
                borderWidth: 1,
                borderColor: themeStyles.borderAccent,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Feather
                name="book"
                size={20}
                color={themeStyles.textAccent}
                style={{ marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700",
                    color: themeStyles.textPrimary,
                  }}
                >
                  {edu.degree}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: themeStyles.textSecondary,
                    marginTop: 4,
                  }}
                >
                  {edu.school} ({edu.date})
                </Text>
              </View>
            </View>
          ))}
        </Animated.View>

        {/* Skills */}
        <Animated.View style={{ width: "100%", marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 22,
              fontWeight: "800",
              textAlign: "center",
              color: themeStyles.textPrimary,
              marginBottom: 16,
            }}
          >
            Skills & Focus Areas
          </Text>
          {skills.map((item, index) => (
            <View
              key={index}
              style={{
                backgroundColor: themeStyles.card,
                borderRadius: 16,
                padding: 20,
                marginBottom: 14,
                borderWidth: 1,
                borderColor: themeStyles.borderAccent,
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "700",
                  marginBottom: 8,
                  color: themeStyles.textAccent,
                }}
              >
                {item.title}
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  lineHeight: 20,
                  color: themeStyles.textSecondary,
                }}
              >
                {item.tech}
              </Text>
            </View>
          ))}
        </Animated.View>

        {/* Hobbies */}
        <Animated.View style={{ width: "100%", marginBottom: 60 }}>
          <Text
            style={{
              fontSize: 22,
              fontWeight: "800",
              textAlign: "center",
              color: themeStyles.textPrimary,
              marginBottom: 16,
            }}
          >
            Hobbies & Interests
          </Text>
          {hobbies.map((hobby, index) => (
            <View
              key={index}
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Text
                style={{
                  color: themeStyles.textAccent,
                  marginRight: 8,
                  fontSize: 16,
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
                {hobby}
              </Text>
            </View>
          ))}
        </Animated.View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
