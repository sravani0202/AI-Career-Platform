import axios from 'axios';

export const analyzeResume = (formData) => {
  return axios.post(
    'http://localhost:5000/api/analyze',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );
};