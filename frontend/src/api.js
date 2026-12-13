import axios from 'axios';

const API_Base = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '') ||
    (import.meta.env.DEV ? 'http://127.0.0.1:8000' : '');

const getApiUrl = (path) => {
    if (!API_Base) {
        throw new Error('Set VITE_API_BASE_URL to the deployed backend URL.');
    }

    return `${API_Base}${path}`;
};

export const analyzeSpec = async (spec) => {
    try {
        const response = await axios.post(getApiUrl('/analyze'), spec);
        return response.data;
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}

export const generateCode = async (spec) => {
    try {
        const response = await axios.post(getApiUrl('/generate-code'), spec);
        return response.data;
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}

export const generateFloorplan = async (graph) => {
    try {
        const response = await axios.post(getApiUrl('/generate-floorplan'), graph);
        return response.data;
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}
// AI Features
export const analyzeWithAI = async (spec) => {
    try {
        const response = await axios.post(getApiUrl('/ai/analyze'), spec);
        return response.data;
    } catch (error) {
        console.error("AI Analysis failed:", error);
        throw error;
    }
};

export const optimizeWithAI = async (spec, goal) => {
    try {
        const response = await axios.post(getApiUrl('/ai/optimize'), spec, { params: { goal } });
        return response.data;
    } catch (error) {
        console.error("AI Optimization failed:", error);
        throw error;
    }
};

export const parseAiSpec = async (text) => {
    const response = await axios.post(getApiUrl('/ai/parse'), { text });
    return response.data;
};
