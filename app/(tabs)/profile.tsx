
import React, {
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
  StyleSheet,
  StatusBar,
} from "react-native";

import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";

import AuthContext from "@/contexts/authContext";
import {
  logout,
  addComment,
  getMyComments,
  deleteComment,
} from "@/utils/actions";

import { Comment } from "@/constants/Comment";

const COLORS = {
  background: "#080F0C",
  surface: "#101914",
  surfaceLight: "#15221A",
  primary: "#55D99A",
  primaryBright: "#79E9B0",
  text: "#F2F7F3",
  secondary: "#91A197",
  muted: "#5E7064",
  divider: "#1D2B22",
  danger: "#F17C7C",
};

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
    if (!commentText.trim() || submitting) return;

    setSubmitting(true);

    try {
      const result = await addComment(commentText.trim());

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

      if (result.success) {
        await fetchComments();
      }
    } catch {
      Alert.alert(t("error.title"), t("error.deleteComment"));
    }
  };

  const handleLogout = () => {
    Alert.alert(
      t("profile.logout.title"),
      t("profile.logout.message"),
      [
        {
          text: t("profile.logout.cancel"),
          style: "cancel",
        },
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
      <View style={styles.notLoggedContainer}>
        <StatusBar barStyle="light-content" />

        <View style={styles.emptyIcon}>
          <Ionicons
            name="person-outline"
            size={32}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.notLoggedTitle}>
          {t("profile.notLoggedIn.title")}
        </Text>

        <Text style={styles.notLoggedSubtitle}>
          {t("profile.notLoggedIn.subtitle")}
        </Text>

        <TouchableOpacity
          onPress={() => router.replace("/login")}
          style={styles.loginButton}
          activeOpacity={0.8}
        >
          <Text style={styles.loginButtonText}>
            {t("profile.notLoggedIn.button")}
          </Text>
          <Ionicons
            name="arrow-forward"
            size={17}
            color={COLORS.background}
          />
        </TouchableOpacity>
      </View>
    );
  }

  const userInitial = user.name?.charAt(0)?.toUpperCase() || "U";

  const accountRows = [
    {
      icon: "person-outline" as const,
      label: t("profile.name", { defaultValue: "Full name" }),
      value: user.name,
    },
    {
      icon: "mail-outline" as const,
      label: t("profile.email", { defaultValue: "Email address" }),
      value: user.email,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>AKLEE / ACCOUNT</Text>
            <Text style={styles.pageTitle}>
              {t("profile.title", { defaultValue: "My Profile" })}
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons
              name="person-outline"
              size={21}
              color={COLORS.primary}
            />
          </View>
        </View>

        {/* PROFILE IDENTITY */}

        <View style={styles.identitySection}>
          <LinearGradient
            colors={["#1B4630", "#10241A", "#101914"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>{userInitial}</Text>
          </LinearGradient>

          <View style={styles.identityInfo}>
            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />
              <Text style={styles.activeText}>
                {t("profile.active", {
                  defaultValue: "ACTIVE ACCOUNT",
                }).toUpperCase()}
              </Text>
            </View>

            <Text style={styles.userName} numberOfLines={1}>
              {user.name}
            </Text>

            <Text style={styles.userEmail} numberOfLines={1}>
              {user.email}
            </Text>
          </View>
        </View>

        <View style={styles.memberLine}>
          <Ionicons
            name="shield-checkmark-outline"
            size={16}
            color={COLORS.primary}
          />
          <Text style={styles.memberText}>
            {t("profile.member", {
              defaultValue: "Aklee Member",
            })}
          </Text>
          <View style={styles.memberDivider} />
          <Text style={styles.memberLabel}>
            {t("profile.accountType", {
              defaultValue: "ACCOUNT TYPE",
            }).toUpperCase()}
          </Text>
        </View>

        {/* ACCOUNT INFORMATION */}

        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>01 / PERSONAL</Text>
              <Text style={styles.sectionTitle}>
                {t("profile.account", {
                  defaultValue: "Account",
                })}
              </Text>
            </View>
          </View>

          <View style={styles.accountContainer}>
            {accountRows.map((item, index) => (
              <View
                key={item.label}
                style={[
                  styles.accountRow,
                  index !== accountRows.length - 1 &&
                    styles.accountRowBorder,
                ]}
              >
                <View style={styles.accountIcon}>
                  <Ionicons
                    name={item.icon}
                    size={19}
                    color={COLORS.primary}
                  />
                </View>

                <View style={styles.accountInfo}>
                  <Text style={styles.accountLabel}>
                    {item.label}
                  </Text>

                  <Text style={styles.accountValue}>
                    {item.value}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* FEEDBACK */}

        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>02 / YOUR VOICE</Text>
              <Text style={styles.sectionTitle}>
                {t("profile.shareThoughts.title")}
              </Text>
              <Text style={styles.sectionDescription}>
                {t("profile.feedbackSubtitle", {
                  defaultValue: "Your feedback helps us grow.",
                })}
              </Text>
            </View>

            <View style={styles.feedbackIcon}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={21}
                color={COLORS.primary}
              />
            </View>
          </View>

          <View style={styles.feedbackContainer}>
            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              placeholder={t("profile.shareThoughts.placeholder")}
              placeholderTextColor={COLORS.muted}
              multiline
              maxLength={500}
              textAlignVertical="top"
              style={styles.textInput}
            />

            <View style={styles.feedbackFooter}>
              <Text style={styles.characterCount}>
                {commentText.length}/500
              </Text>

              <TouchableOpacity
                onPress={handleAddComment}
                disabled={submitting || !commentText.trim()}
                activeOpacity={0.8}
                style={[
                  styles.sendButton,
                  (!commentText.trim() || submitting) &&
                    styles.sendButtonDisabled,
                ]}
              >
                {submitting ? (
                  <ActivityIndicator
                    size="small"
                    color={COLORS.background}
                  />
                ) : (
                  <>
                    <Text style={styles.sendButtonText}>
                      {t("profile.send", {
                        defaultValue: "Send feedback",
                      })}
                    </Text>
                    <Ionicons
                      name="arrow-up"
                      size={17}
                      color={COLORS.background}
                    />
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* COMMENTS */}

        <View style={styles.section}>
          <View style={styles.commentsHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>03 / HISTORY</Text>
              <Text style={styles.sectionTitle}>
                {t("profile.comments.title")}
              </Text>
              <Text style={styles.sectionDescription}>
                {comments.length}{" "}
                {t("profile.feedbackCount", {
                  defaultValue: "entries",
                })}
              </Text>
            </View>

            {loading && (
              <ActivityIndicator
                color={COLORS.primary}
                size="small"
              />
            )}
          </View>

          {!loading && comments.length === 0 ? (
            <View style={styles.emptyComments}>
              <Ionicons
                name="chatbox-ellipses-outline"
                size={27}
                color={COLORS.muted}
              />

              <Text style={styles.emptyCommentsTitle}>
                {t("profile.comments.emptyTitle")}
              </Text>

              <Text style={styles.emptyCommentsSubtitle}>
                {t("profile.comments.emptySubtitle")}
              </Text>
            </View>
          ) : (
            comments.map((comment, index) => (
              <View
                key={comment.id ?? index}
                style={styles.commentItem}
              >
                <View style={styles.commentHeader}>
                  <View style={styles.commentAvatar}>
                    <Text style={styles.commentAvatarText}>
                      {userInitial}
                    </Text>
                  </View>

                  <View style={styles.commentMeta}>
                    <Text style={styles.commentName}>
                      {user.name}
                    </Text>

                    <Text style={styles.commentDate}>
                      {new Date(
                        comment.created_at
                      ).toLocaleDateString()}
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={() =>
                      Alert.alert(
                        t("profile.comments.deleteTitle"),
                        t("profile.comments.deleteMessage"),
                        [
                          {
                            text: t(
                              "profile.comments.deleteCancel"
                            ),
                            style: "cancel",
                          },
                          {
                            text: t(
                              "profile.comments.deleteConfirm"
                            ),
                            style: "destructive",
                            onPress: () =>
                              handleDeleteComment(comment.id),
                          },
                        ]
                      )
                    }
                    style={styles.deleteButton}
                  >
                    <Ionicons
                      name="trash-outline"
                      size={17}
                      color={COLORS.danger}
                    />
                  </TouchableOpacity>
                </View>

                <Text style={styles.commentText}>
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
          style={styles.logoutButton}
        >
          <Ionicons
            name="log-out-outline"
            size={19}
            color={COLORS.danger}
          />

          <Text style={styles.logoutText}>
            {t("profile.logout.confirm")}
          </Text>

          <View style={{ flex: 1 }} />

          <Ionicons
            name="arrow-forward"
            size={17}
            color={COLORS.muted}
          />
        </TouchableOpacity>

        <Text style={styles.footerText}>
          AKLEE · YOUR FOOD, YOUR WAY
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 45,
    paddingBottom: 45,
  },

  notLoggedContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 35,
  },

  emptyIcon: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  notLoggedTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 10,
  },

  notLoggedSubtitle: {
    color: COLORS.secondary,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 28,
  },

  loginButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 13,
  },

  loginButtonText: {
    color: COLORS.background,
    fontWeight: "700",
    fontSize: 14,
  },

  // HEADER

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 38,
  },

  eyebrow: {
    fontSize: 10,
    letterSpacing: 2.5,
    color: COLORS.primary,
    fontWeight: "700",
    marginBottom: 9,
  },

  pageTitle: {
    fontSize: 30,
    color: COLORS.text,
    fontWeight: "700",
    letterSpacing: -1,
  },

  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  // IDENTITY

  identitySection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#356448",
  },

  avatarText: {
    fontSize: 34,
    color: COLORS.primaryBright,
    fontWeight: "700",
  },

  identityInfo: {
    flex: 1,
    marginLeft: 19,
  },

  activeBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 7,
  },

  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginRight: 7,
  },

  activeText: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.3,
  },

  userName: {
    fontSize: 21,
    color: COLORS.text,
    fontWeight: "700",
    letterSpacing: -0.5,
  },

  userEmail: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 5,
  },

  memberLine: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.divider,
  },

  memberText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 9,
  },

  memberDivider: {
    height: 13,
    width: 1,
    backgroundColor: COLORS.divider,
    marginHorizontal: 13,
  },

  memberLabel: {
    fontSize: 9,
    letterSpacing: 1,
    color: COLORS.muted,
    fontWeight: "600",
  },

  // SECTIONS

  section: {
    marginTop: 42,
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  sectionEyebrow: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 8,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: "700",
    letterSpacing: -0.6,
  },

  sectionDescription: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 7,
  },

  // ACCOUNT

  accountContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    paddingHorizontal: 17,
  },

  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 19,
  },

  accountRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },

  accountIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
  },

  accountInfo: {
    flex: 1,
    marginLeft: 14,
  },

  accountLabel: {
    color: COLORS.muted,
    fontSize: 11,
    marginBottom: 5,
  },

  accountValue: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "600",
  },

  // FEEDBACK

  feedbackIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  feedbackContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    padding: 17,
  },

  textInput: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 23,
    minHeight: 115,
    paddingTop: 3,
    paddingBottom: 12,
  },

  feedbackFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    paddingTop: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  characterCount: {
    color: COLORS.muted,
    fontSize: 11,
  },

  sendButton: {
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 11,
  },

  sendButtonDisabled: {
    opacity: 0.4,
  },

  sendButtonText: {
    color: COLORS.background,
    fontSize: 12,
    fontWeight: "700",
  },

  // COMMENTS

  commentsHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  emptyComments: {
    backgroundColor: COLORS.surface,
    borderRadius: 17,
    paddingVertical: 35,
    paddingHorizontal: 20,
    alignItems: "center",
  },

  emptyCommentsTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 14,
  },

  emptyCommentsSubtitle: {
    color: COLORS.secondary,
    fontSize: 12,
    textAlign: "center",
    lineHeight: 19,
    marginTop: 7,
  },

  commentItem: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 17,
    marginBottom: 11,
  },

  commentHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  commentAvatar: {
    width: 37,
    height: 37,
    borderRadius: 13,
    backgroundColor: COLORS.surfaceLight,
    alignItems: "center",
    justifyContent: "center",
  },

  commentAvatarText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: "700",
  },

  commentMeta: {
    flex: 1,
    marginLeft: 11,
  },

  commentName: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "600",
  },

  commentDate: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 4,
  },

  deleteButton: {
    width: 35,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
  },

  commentText: {
    color: "#B5C2B9",
    fontSize: 13,
    lineHeight: 22,
  },

  // LOGOUT

  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 20,
    marginTop: 40,
    borderTopWidth: 1,
    borderTopColor: COLORS.divider,
    marginBottom: 40
  },

  logoutText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: "600",
    marginLeft: 11,
  },

  footerText: {
    color: "#34443A",
    fontSize: 9,
    letterSpacing: 2,
    textAlign: "center",
    marginTop: 12,
  },
});
