import SafeAreaView from "@/components/SafeAreaView";
import { useClerk, useUser } from "@clerk/expo";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function Profile() {
  const { isLoaded, user } = useUser();
  const { signOut } = useClerk();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
    } catch {
      Alert.alert("Unable to sign out", "Please try again.");
      setIsSigningOut(false);
    }
  };

  if (!isLoaded) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-vista-white" edges={["top"]}>
        <ActivityIndicator color="#ab3500" />
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-vista-white px-6" edges={["top"]}>
        <Text className="text-center text-base text-kabul">
          Sign in to view your profile.
        </Text>
      </SafeAreaView>
    );
  }

  const displayName = user.fullName || user.username || "Cookbook user";
  const email = user.primaryEmailAddress?.emailAddress || "No email address";

  return (
    <SafeAreaView className="flex-1 bg-vista-white px-5 p-4" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-10"
        showsVerticalScrollIndicator={false}
      >
        <Text className="text-3xl font-bold text-cod-gray">Profile</Text>
        <Text className="mt-1 text-base text-kabul">
          Your account and cooking space
        </Text>

        <View className="mt-7 items-center rounded-3xl bg-white px-5 py-7 shadow-sm">
          <View className="h-28 w-28 overflow-hidden rounded-full border-4 border-global-sand">
            <Image
              source={{ uri: user.imageUrl }}
              className="h-full w-full"
              resizeMode="cover"
            />
          </View>
          <Text className="mt-4 text-2xl font-bold text-cod-gray text-center">
            {displayName}
          </Text>
          <Text className="mt-1 text-center text-sm text-kabul">{email}</Text>
        </View>

        <Text className="mb-3 mt-8 text-lg font-bold text-cod-gray">
          Account details
        </Text>
        <View className="rounded-2xl bg-white px-4">
          <View className="flex-row items-center py-4">
            <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-global-sand">
              <FontAwesome name="user-o" color="#594139" size={17} />
            </View>
            <View className="flex-1">
              <Text className="text-xs font-medium uppercase tracking-wide text-kabul">
                Name
              </Text>
              <Text className="mt-1 text-base font-medium text-cod-gray">
                {displayName}
              </Text>
            </View>
          </View>

          <View className="h-px bg-ebb" />

          <View className="flex-row items-center py-4">
            <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-global-sand">
              <FontAwesome name="envelope-o" color="#594139" size={16} />
            </View>
            <View className="flex-1">
              <Text className="text-xs font-medium uppercase tracking-wide text-kabul">
                Email
              </Text>
              <Text className="mt-1 text-base font-medium text-cod-gray">
                {email}
              </Text>
            </View>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sign out"
          disabled={isSigningOut}
          className="mt-8 h-14 flex-row items-center justify-center gap-2 rounded-2xl border border-cavern-pink bg-white active:bg-global-sand"
          onPress={handleSignOut}
        >
          {isSigningOut ? (
            <ActivityIndicator color="#ab3500" />
          ) : (
            <>
              <FontAwesome name="sign-out" color="#ab3500" size={18} />
              <Text className="text-base font-semibold text-fire">Sign out</Text>
            </>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
