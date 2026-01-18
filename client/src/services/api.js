import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Automatically add the Auth token to every request if it exists
API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

// Student APIs 
export const submitQuery = (queryData) => API.post('/student/query', queryData);

// Teacher APIs 
export const fetchQueries = () => API.get('/teacher/queries');
export const replyToQuery = (id, replyData) => API.patch(`/teacher/query/${id}`, replyData);
export const chatWithGemini = (prompt) => API.post('/teacher/chat', { prompt });

export default API;