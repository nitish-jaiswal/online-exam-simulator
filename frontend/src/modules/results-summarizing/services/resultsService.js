import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

export const getResults = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/results`);
    return response.data;  
  } catch (error) {
    console.error("Error fetching results:", error);
    throw error;  
  }
};
