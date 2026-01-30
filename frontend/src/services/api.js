
const BASE_URL = "http://localhost:8000";

export const downloadVideo = async (url) => {
  const response = await fetch(`${BASE_URL}/download`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    throw new Error("Download failed");
  }

  return response.json();
};
