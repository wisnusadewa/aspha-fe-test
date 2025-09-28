import { User } from '@/features/users/types/user';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface initialStateUser {
  newUser: User[];
}

const initialState: initialStateUser = {
  newUser: [],
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.newUser.push({ ...action.payload, isNew: true });
    },
  },
});

export const { addUser } = userSlice.actions;

export default userSlice.reducer;
