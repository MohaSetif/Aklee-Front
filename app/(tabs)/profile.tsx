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
    } catch (error) {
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
        fetchComments();
      }
    } catch (error) {
      Alert.alert(t("error.title"), t("error.addComment"));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (id: number) => {
    try {
      const result = await deleteComment(id);
      if (result.success) {
        fetchComments();
      }
    } catch (error) {
      Alert.alert(t("error.title"), t("error.deleteComment"));
    }
  };

  const handleLogout = async () => {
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
      <View className="flex-1 items-center justify-center bg-background-base p-6">
        <Text className="text-2xl font-bold text-white mb-4">
          {t("profile.notLoggedIn.title")}
        </Text>
        <Text className="text-white/20 mb-6 text-center">
          {t("profile.notLoggedIn.subtitle")}
        </Text>
        <TouchableOpacity
          className="bg-primary px-8 py-3 rounded-lg shadow-lg"
          onPress={() => router.replace("/login")}
        >
          <Text className="text-white text-lg font-medium">
            {t("profile.notLoggedIn.button")}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const userInitial = user.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <ScrollView className="flex-1 bg-background-base">
      <LinearGradient
        colors={["#7defbd", "#54C392", "#11a765"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="pt-14 pb-10 px-6 rounded-b-3xl shadow-lg"
      >
        <View className="items-center">
          <View className="w-28 h-28 rounded-full mb-4 overflow-hidden items-center justify-center bg-white/20 border-4 border-white/30 shadow-xl">
            <Text className="text-4xl font-bold text-white">{userInitial}</Text>
          </View>
          <Text className="text-3xl font-bold text-white mb-1">{user.name}</Text>
          <Text className="text-gray-100 text-lg opacity-90 mb-4">
            {user.email}
          </Text>

          <TouchableOpacity
            className="bg-white/20 px-6 py-2 rounded-full flex-row items-center"
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={18} color="white" />
            <Text className="text-white font-medium ml-2">
              {t("profile.logout.confirm")}
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View className="px-6 mt-8">
        <View className="bg-background-light rounded-2xl p-6 shadow-lg mb-8">
          <Text className="text-white text-xl font-semibold mb-4">
            {t("profile.shareThoughts.title")}
          </Text>
          <View className="flex-row items-end gap-3 w-full mt-4">
            <View className="flex-1">
              <TextInput
                className="bg-background-dark text-white rounded-xl px-5 py-3"
                value={commentText}
                onChangeText={setCommentText}
                placeholder={t("profile.shareThoughts.placeholder")}
                placeholderTextColor="gray"
                multiline
              />
            </View>

            <LinearGradient
              colors={["#7defbd", "#54C392", "#11a765"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ padding: 10, borderRadius: 100 }}
            >
              <TouchableOpacity
                onPress={handleAddComment}
                disabled={submitting || !commentText.trim()}
                style={{ opacity: submitting || !commentText.trim() ? 0.6 : 1 }}
              >
                {submitting ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Ionicons name="send" size={20} color="white" />
                )}
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>

        <View className="mb-10">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white text-xl font-semibold">
              {t("profile.comments.title")}
            </Text>
            {loading && <ActivityIndicator color="#9CA3AF" size="small" />}
          </View>

          {!loading && comments.length === 0 ? (
            <View className="bg-background-light rounded-2xl p-6 items-center justify-center">
              <Ionicons name="chatbox-outline" size={48} color="gray" />
              <Text className="text-white/20 mt-3 text-center">
                {t("profile.comments.emptyTitle")}
              </Text>
              <Text className="text-white/20 text-sm text-center mt-1">
                {t("profile.comments.emptySubtitle")}
              </Text>
            </View>
          ) : (
            comments.map((comment, index) => (
              <View
                key={index}
                className="bg-background-light rounded-xl p-5 mb-4 shadow-md"
              >
                <View className="flex-row justify-between items-start">
                  <View className="flex-row items-center mb-2">
                    <View className="w-8 h-8 rounded-full overflow-hidden items-center justify-center bg-background-dark mr-2">
                      <Text className="text-white font-medium">{userInitial}</Text>
                    </View>
                    <Text className="text-white/20 text-sm">
                      {new Date(comment.created_at).toLocaleDateString()}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() =>
                      Alert.alert(
                        t("profile.comments.deleteTitle"),
                        t("profile.comments.deleteMessage"),
                        [
                          { text: t("profile.comments.deleteCancel"), style: "cancel" },
                          {
                            text: t("profile.comments.deleteConfirm"),
                            style: "destructive",
                            onPress: () => handleDeleteComment(comment.id),
                          },
                        ]
                      )
                    }
                  >
                    <Ionicons name="trash-outline" size={18} color="#F87171" />
                  </TouchableOpacity>
                </View>
                <Text className="text-white">{comment.text}</Text>
              </View>
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}
