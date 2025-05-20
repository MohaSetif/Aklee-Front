import axios from "axios";
import { Platform } from "react-native";
import { getToken, setToken } from "./tokenService";
import { deleteItemAsync } from "expo-secure-store";

export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm extends LoginForm {
  name: string;
  confirmPassword: string;
}

const API_URL = process.env.EXPO_PUBLIC_API_URL
const AI_URL = process.env.EXPO_PUBLIC_AI_URL

/**
 * Login Function
 */
export async function loginUser(data: LoginForm): Promise<{ success: boolean; message: string }> {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      email: data.email,
      password: data.password,
      device_name: `${Platform.Version} - ${Platform.OS}`,
    });

    if (response.data?.token) {
      await setToken(response.data.token);
      return { success: true, message: "Logged in successfully." };
    }

    return { success: false, message: "Login failed. Please try again." };
  } catch (error: any) {
    const errors = error.response?.data?.errors;

    if (errors) {
      const messages = Object.values(errors).flat();
      return { success: false, message: messages[0] as string };
    }

    return { success: false, message: "An error occurred while logging in." };
  }
}

/**
 * Register Function
 */
export async function registerUser(data: RegisterForm): Promise<{ success: boolean; message: string }> {
  if (data.password !== data.confirmPassword) {
    return { success: false, message: "Passwords do not match." };
  }

  try {
    const response = await axios.post(`${API_URL}/register`, {
      name: data.name,
      email: data.email,
      password: data.password,
      device_name: `${Platform.Version} - ${Platform.OS}`,
    });

    if (response.data?.token) {
      await setToken(response.data.token);
      return { success: true, message: "Account created successfully." };
    }

    return { success: false, message: "Registration failed." };
  } catch (error: any) {
    const errors = error.response?.data?.errors;

    if (errors) {
      const messages = Object.values(errors).flat();
      return { success: false, message: messages[0] as string };
    }

    return { success: false, message: "An error occurred while registering." };
  }
}

/**
 * Load Current User Function
 */
export async function loadCurrentUser(): Promise<any> {
  try {
    const token = await getToken();
    if (!token) return null

    const response = await axios.get(`${API_URL}/user`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return response.data;
  } catch (error) {
    return { success: false, message: "Couldn't retrieve current user's name!" };
  }
}

/**
 * Logout of current session
 */
export async function logout(): Promise<any> {
  const token = await getToken()
  await axios.post(`${API_URL}/logout`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });

  await setToken(null)
}

/**
 * Add a new comment
 */
export async function addComment(text: string): Promise<{ success: boolean; comment?: any; message?: string }> {
  try {
    const token = await getToken();
    const response = await axios.post(`${API_URL}/add-comment`, { text }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return { success: true, comment: response.data.comment };
  } catch (error) {
    return { success: false, message: "Failed to add comment" };
  }
}


/**
 * Get all comments by current user
 */
export async function getMyComments(): Promise<any[]> {
  try {
    const token = await getToken();
    const response = await axios.get(`${API_URL}/my-comments`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data.comments;
  } catch (error) {
    return [];
  }
}

/**
 * Delete comment
 */
export async function deleteComment(id: number): Promise<{ success: boolean; message?: string }> {
  try {
    const token = await getToken();
    const response = await axios.delete(`${API_URL}/delete-comment/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return { success: true, message: response.data.message };
  } catch (error) {
    return { success: false, message: "Failed to delete comment" };
  }
}

/**
 * Process image and extract nutrition data
 */
export const extractNutritionData = async (imageUri: string) => {
  const formData = new FormData();
  formData.append('image', {
    uri: imageUri,
    type: 'image/jpeg',
    name: 'upload.jpg',
  } as any);

  const token = await getToken();

  if (!token) {
    return { success: false, message: "You need to be logged in to use this feature." };
  }

  const response = await axios.post(`${API_URL}/ocr/process`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const formatNutritionLabel = (data: Record<string, string>) => ({
  energyKcal: parseFloat(data.energy_kcal || '0'),
  sugar: parseFloat(data.sugars || '0'),
  saturated_fat: parseFloat(data.saturated_fat || '0'),
  carbohydrates: parseFloat(data.carbohydrates || '0'),
  salt: parseFloat(data.salt || '0'),
  fiber: parseFloat(data.fiber || '0'),
  fat: parseFloat(data.fat || '0'),
  proteins: parseFloat(data.proteins || '0'),
  fruits_vegetables_nuts: parseFloat(data.fruits_vegetables_nuts || '0'),
});


/**
 * Feed nutrition data to the AI classifier
 */
export const fetchNutriscore = async (nutrients: Record<string, number>) => {
  // console.log('fetchNutriscore', nutrients);
  const token = await getToken();

  console.log(token)

  if (!token) {
    throw new Error("You need to be logged in to use this feature.");
  }

  try {
    const response = await axios.post(
      `${AI_URL}/predict`,
      nutrients,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error during fetchNutriscore:', error);
    throw error; // Rethrow the error for handling at the calling point
  }
};
