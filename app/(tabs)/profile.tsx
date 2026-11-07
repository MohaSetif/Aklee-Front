
import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import AuthContext from "@/contexts/authContext";
import { logout, addComment, getMyComments, deleteComment } from "@/utils/actions";
import { Comment } from "@/constants/Comment";

export default function Profile() {
  const { t } = useTranslation();
  const { user, setUser } = useContext(AuthContext)!;

  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = useCallback(async () => {
    setLoading(true);
    try {
      const userComments = await getMyComments();
      setComments(userComments);
    } catch {
      Alert.alert(t("error.title"), t("error.loadComments"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  const handleAddComment = async () => {
    if (!commentText.trim()) return;

    setSubmitting(true);
    try {
      const result = await addComment(commentText);
      if (result.success) {
        setCommentText("");
        await fetchComments();
      }
    } catch {
      Alert.alert(t("error.title"), t("error.addComment"));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (id: number) => {
    try {
      const result = await deleteComment(id);
      if (result.success) await fetchComments();
    } catch {
      Alert.alert(t("error.title"), t("error.deleteComment"));
    }
  };

  const handleLogout = () => {
    Alert.alert(
      t("profile.logout.title"),
      t("profile.logout.message"),
      [
        { text: t("profile.logout.cancel"), style: "cancel" },
        {
          text: t("profile.logout.confirm"),
          style: "destructive",
          onPress: async () => {
            await logout();
            setUser(null);
            router.replace("/login");
          },
        },
      ]
    );
  };

  useEffect(() => {
    if (user) fetchComments();
  }, [user, fetchComments]);

  if (!user) {
    return (
      <View className="flex-1 bg-[#080F0C] items-center justify-center px-8">
        <View className="w-20 h-20 rounded-full bg-[#14231B] items-center justify-center mb-6">
          <Ionicons name="person-outline" size={34} color="#55D99A" />
        </View>

        <Text className="text-white text-2xl font-bold mb-2">
          {t("profile.notLoggedIn.title")}
        </Text>

        <Text className="text-gray-500 text-center mb-8">
          {t("profile.notLoggedIn.subtitle")}
        </Text>

        <TouchableOpacity
          onPress={() => router.replace("/login")}
          className="bg-[#22C982] rounded-2xl px-8 py-4"
        >
          <Text className="text-[#06110B] font-bold">
            {t("profile.notLoggedIn.button")}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const userInitial = user.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <ScrollView
      className="flex-1 bg-[#080F0C]"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 50 }}
    >
      {/* HEADER */}
      <View className="px-6 mb-12 pt-8">
        <View className="flex-row justify-between items-center mb-10">
          <View>
            <Text className="text-white text-2xl font-bold">
              {t("profile.title", { defaultValue: "My Profile" })}
            </Text>
          </View>

          <View className="w-11 h-11 rounded-2xl bg-[#121E18] border border-[#26382E] items-center justify-center">
            <Ionicons name="person-outline" size={21} color="#8AAB98" />
          </View>
        </View>

        {/* PROFILE CARD */}
        <View className="bg-[#101B15] rounded-[28px] p-6 border border-[#20362A] overflow-hidden">
          <LinearGradient
            colors={["rgba(34,201,130,0.13)", "transparent"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              position: "absolute",
              width: 230,
              height: 230,
              top: -130,
              left: -90,
              borderRadius: 120,
            }}
          />

          <View className="flex-row items-center">
            <View className="w-[76px] h-[76px] rounded-full bg-[#193E2B] border border-[#3C9668] items-center justify-center">
              <Text className="text-[#7DF0B4] text-3xl font-bold">
                {userInitial}
              </Text>
            </View>

            <View className="flex-1 ml-4">
              <Text className="text-white text-xl font-bold" numberOfLines={1}>
                {user.name}
              </Text>
              <Text className="text-gray-400 text-sm mt-1" numberOfLines={1}>
                {user.email}
              </Text>

              <View className="flex-row items-center mt-3">
                <View className="w-2 h-2 rounded-full bg-[#4ADE91] mr-2" />
                <Text className="text-[#69DDA0] text-xs font-medium">
                  {t("profile.active", { defaultValue: "Active account" })}
                </Text>
              </View>
            </View>
          </View>

          <View className="h-[1px] bg-[#26382E] my-6" />

          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-gray-500 text-xs mb-1">
                {t("profile.accountType", { defaultValue: "ACCOUNT TYPE" })}
              </Text>
              <Text className="text-white font-semibold">
                {t("profile.member", { defaultValue: "Aklee Member" })}
              </Text>
            </View>

            <View className="w-10 h-10 rounded-xl bg-[#193E2B] items-center justify-center">
              <Ionicons name="shield-checkmark-outline" size={20} color="#55D99A" />
            </View>
          </View>
        </View>

        {/* ACCOUNT SECTION */}
        <View className="mt-9">
          <Text className="text-gray-500 text-xs font-bold tracking-[2px] mb-4">
            {t("profile.account", { defaultValue: "ACCOUNT" }).toUpperCase()}
          </Text>

          <View className="bg-[#101B15] rounded-2xl border border-[#20362A] px-5">
            <View className="flex-row items-center py-5">
              <View className="w-10 h-10 rounded-xl bg-[#193E2B] items-center justify-center">
                <Ionicons name="person-outline" size={19} color="#55D99A" />
              </View>
              <View className="flex-1 ml-4">
                <Text className="text-gray-500 text-xs mb-1">
                  {t("profile.name", { defaultValue: "Full name" })}
                </Text>
                <Text className="text-white font-medium">{user.name}</Text>
              </View>
            </View>

            <View className="h-[1px] bg-[#26382E]" />

            <View className="flex-row items-center py-5">
              <View className="w-10 h-10 rounded-xl bg-[#193E2B] items-center justify-center">
                <Ionicons name="mail-outline" size={19} color="#55D99A" />
              </View>
              <View className="flex-1 ml-4">
                <Text className="text-gray-500 text-xs mb-1">
                  {t("profile.email", { defaultValue: "Email address" })}
                </Text>
                <Text className="text-white font-medium">{user.email}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* FEEDBACK SECTION */}
        <View className="mt-10">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-white text-xl font-bold">
                {t("profile.shareThoughts.title")}
              </Text>
              <Text className="text-gray-500 text-sm mt-1">
                {t("profile.feedbackSubtitle", {
                  defaultValue: "Help us make Aklee better.",
                })}
              </Text>
            </View>

            <View className="w-11 h-11 rounded-2xl bg-[#193E2B] items-center justify-center">
              <Ionicons name="chatbubble-ellipses-outline" size={21} color="#55D99A" />
            </View>
          </View>

          <View className="bg-[#101B15] rounded-2xl border border-[#20362A] p-4">
            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              placeholder={t("profile.shareThoughts.placeholder")}
              placeholderTextColor="#65776B"
              multiline
              textAlignVertical="top"
              className="text-white text-sm min-h-[110px]"
            />

            <View className="flex-row justify-between items-center mt-3 pt-4 border-t border-[#26382E]">
              <Text className="text-gray-600 text-xs">
                {commentText.length}/500
              </Text>

              <TouchableOpacity
                onPress={handleAddComment}
                disabled={submitting || !commentText.trim()}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#65E8A7", "#22C982"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: 18,
                    paddingVertical: 11,
                    borderRadius: 14,
                    opacity: submitting || !commentText.trim() ? 0.45 : 1,
                  }}
                >
                  {submitting ? (
                    <ActivityIndicator size="small" color="#06110B" />
                  ) : (
                    <>
                      <Text className="text-[#06110B] font-bold mr-2">
                        {t("profile.send", { defaultValue: "Send feedback" })}
                      </Text>
                      <Ionicons name="arrow-forward" size={16} color="#06110B" />
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* COMMENTS */}
        <View className="mt-10 mb-4">
          <View className="flex-row justify-between items-center mb-5">
            <View>
              <Text className="text-white text-xl font-bold">
                {t("profile.comments.title")}
              </Text>
              <Text className="text-gray-500 text-sm mt-1">
                {comments.length} {t("profile.feedbackCount", { defaultValue: "entries" })}
              </Text>
            </View>

            {loading && <ActivityIndicator color="#55D99A" size="small" />}
          </View>

          {!loading && comments.length === 0 ? (
            <View className="bg-[#101B15] rounded-2xl border border-[#20362A] py-10 px-6 items-center">
              <View className="w-14 h-14 rounded-2xl bg-[#193E2B] items-center justify-center mb-4">
                <Ionicons name="chatbox-outline" size={25} color="#55D99A" />
              </View>
              <Text className="text-white font-semibold text-base">
                {t("profile.comments.emptyTitle")}
              </Text>
              <Text className="text-gray-500 text-sm text-center mt-2">
                {t("profile.comments.emptySubtitle")}
              </Text>
            </View>
          ) : (
            comments.map((comment, index) => (
              <View
                key={comment.id ?? index}
                className="bg-[#101B15] rounded-2xl border border-[#20362A] p-5 mb-3"
              >
                <View className="flex-row justify-between items-center mb-4">
                  <View className="flex-row items-center">
                    <View className="w-9 h-9 rounded-full bg-[#193E2B] items-center justify-center">
                      <Text className="text-[#7DF0B4] font-bold">
                        {userInitial}
                      </Text>
                    </View>

                    <View className="ml-3">
                      <Text className="text-white text-sm font-semibold">
                        {user.name}
                      </Text>
                      <Text className="text-gray-500 text-xs mt-1">
                        {new Date(comment.created_at).toLocaleDateString()}
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={() =>
                      Alert.alert(
                        t("profile.comments.deleteTitle"),
                        t("profile.comments.deleteMessage"),
                        [
                          {
                            text: t("profile.comments.deleteCancel"),
                            style: "cancel",
                          },
                          {
                            text: t("profile.comments.deleteConfirm"),
                            style: "destructive",
                            onPress: () => handleDeleteComment(comment.id),
                          },
                        ]
                      )
                    }
                    className="w-9 h-9 rounded-xl bg-[#281A1B] items-center justify-center"
                  >
                    <Ionicons name="trash-outline" size={17} color="#F87171" />
                  </TouchableOpacity>
                </View>

                <Text className="text-gray-300 text-sm leading-6">
                  {comment.text}
                </Text>
              </View>
            ))
          )}
        </View>

        {/* LOGOUT */}
        <TouchableOpacity
          onPress={handleLogout}
          activeOpacity={0.7}
          className="flex-row items-center justify-center py-5 mt-5 border-t border-[#20362A]"
        >
          <Ionicons name="log-out-outline" size={19} color="#F87171" />
          <Text className="text-[#F87171] font-semibold ml-2">
            {t("profile.logout.confirm")}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
