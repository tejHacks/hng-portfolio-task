import { useContext, useEffect, useRef } from "react";
import {
  Animated,
  Linking,
  SafeAreaView,
  Text,
  TouchableOpacity,
} from "react-native";
import { ThemeContext } from "../components/context/ThemeContext";
// import Icon from "react-native-vector-icons/Ionicons";
import { Ionicons as Icon } from "@expo/vector-icons";

export default function Contact() {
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
    surface: isDark ? "#1a1a1a" : "#ffffff",
    textPrimary: isDark ? "#f9fafb" : "#1f2937",
    textSecondary: isDark ? "#9ca3af" : "#6b7280",
    accent: isDark ? "#60a5fa" : "#2563eb",
    border: isDark ? "#374151" : "#e5e7eb",
  };

  const contacts = [
    {
      name: "GitHub",
      icon: "logo-github",
      color: isDark ? "#f9fafb" : "#000",
      link: "https://www.github.com/tejHacks",
    },
    {
      name: "Twitter / X",
      icon: "logo-twitter",
      color: "#1DA1F2",
      link: "https://x.com/OlatejuOlamid10",
    },
    {
      name: "LinkedIn",
      icon: "logo-linkedin",
      color: "#0077B5",
      link: "https://www.linkedin.com/in/olateju-olamide-22314a292/",
    },
    {
      name: "Facebook",
      icon: "logo-facebook",
      color: "#1877F2",
      link: "https://www.facebook.com/tejthedev",
    },
    {
      name: "WhatsApp",
      icon: "logo-whatsapp",
      color: "#25D366",
      link: "https://wa.me/2348086976247",
    },
    {
      name: "Email",
      icon: "mail-outline",
      color: "#EA4335",
      link: "mailto:olateju202@gmail.com",
    },
    {
      name: "Medium",
      icon: "document-text-outline",
      color: isDark ? "#9ca3af" : "#000",
      link: "https://medium.com/@olateju202",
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
          paddingVertical: 40,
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
            marginBottom: 20,
            opacity: scrollY.interpolate({
              inputRange: [0, 150],
              outputRange: [1, 0.7],
              extrapolate: "clamp",
            }),
          }}
        >
          <Text
            style={{
              fontSize: 28,
              fontWeight: "900",
              textAlign: "center",
              color: themeStyles.accent,
            }}
          >
            Let’s Connect
          </Text>
          <Text
            style={{
              fontSize: 16,
              textAlign: "center",
              color: themeStyles.textSecondary,
              marginTop: 6,
              lineHeight: 22,
            }}
          >
            I’d love to collaborate, share ideas, or discuss cool projects.
          </Text>
        </Animated.View>

        {/* Contact Cards */}
        <Animated.View
          style={{
            width: "100%",
            opacity: scrollY.interpolate({
              inputRange: [100, 400],
              outputRange: [0.6, 1],
              extrapolate: "clamp",
            }),
            transform: [
              {
                translateY: scrollY.interpolate({
                  inputRange: [100, 400],
                  outputRange: [20, 0],
                  extrapolate: "clamp",
                }),
              },
            ],
          }}
        >
          {contacts.map((contact, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => Linking.openURL(contact.link)}
              activeOpacity={0.8}
              style={{
                backgroundColor: themeStyles.surface,
                borderRadius: 14,
                paddingVertical: 14,
                paddingHorizontal: 18,
                marginBottom: 14,
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1,
                borderColor: themeStyles.border,
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              <Icon
                name={contact.icon as any}
                size={26}
                color={contact.color}
                style={{ marginRight: 12 }}
              />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: themeStyles.textPrimary,
                }}
              >
                {contact.name}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}
