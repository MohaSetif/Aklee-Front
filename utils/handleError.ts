export const handleApiError = (error: any): { success: false; message: string } => {
  if (error.code === 'ERR_NETWORK') {
    return { success: false, message: "Network error. Please check your connection." };
  }

  const errors = error.response?.data?.errors;
  const errorMessage = error.response?.data?.message;

  if (errors) {
    const messages = Object.values(errors).flat();
    return { success: false, message: messages[0] as string };
  }

  if (errorMessage) {
    return { success: false, message: errorMessage };
  }

  return { 
    success: false, 
    message: error.message || "An unexpected error occurred." 
  };
};