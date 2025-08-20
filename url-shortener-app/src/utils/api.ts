import axios from 'axios';

const API_URL = 'https://api.example.com/shorten'; // Replace with your actual API endpoint

export const shortenUrl = async (url: string): Promise<string> => {
    try {
        const response = await axios.post(API_URL, { url });
        return response.data.shortenedUrl; // Adjust based on your API response structure
    } catch (error) {
        throw new Error('Error shortening the URL');
    }
};