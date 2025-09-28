import axiosInstance from '@/lib/axios';
import axios from 'axios';
import { PhoneValidateResponse, UsersResponse } from '../types/user';

const ABSTRACT_API_KEY = process.env.NEXT_PUBLIC_ABSTRACT_KEY;
const ABSTRACT_API_URL = process.env.NEXT_PUBLIC_ABSTRACT_URL;

export const getUsersService = async (limit: number, skip: number): Promise<UsersResponse | null> => {
  try {
    const res = await axiosInstance.get(`/users?limit=${limit}&skip=${skip}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const searchUserService = async (search: string): Promise<UsersResponse | null> => {
  try {
    const res = await axiosInstance.get(`/users/search?q=${search}`);
    return res.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const validatePhoneService = async (phone: string): Promise<PhoneValidateResponse | null> => {
  try {
    const res = await axios.get(`${ABSTRACT_API_URL}/v1/?api_key=${ABSTRACT_API_KEY}&phone=${phone}`);
    console.log('data???', res.data);
    return res.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
