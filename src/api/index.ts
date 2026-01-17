import axiosInstance from "../plugins/axios";
export const useApi = () => {
  async function getRequest(url: string, params = {}) {
    try {
      const response = await axiosInstance.get(url, { params });
      return response.data;
    } catch (error) {
      console.error("GET request error:", error);
      throw error;
    }
  }
  async function postRequest(url: string, body = {}, params = {}) {
    try {
      const response = await axiosInstance.post(url, body, params);
      return response;
    } catch (error) {
      console.error("POST request error:", error);
      throw error;
    }
  }
  return { getRequest, postRequest };
};
