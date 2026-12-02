import axios from 'axios'

export default axios.create({
    baseURL: 'https://authentication-rzfd.onrender.com/api'
})
export const axiosPrivate = axios.create({
    baseURL: 'https://authentication-rzfd.onrender.com/api',
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true
})
