import {createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: null,
    token: null,
    isLoggedIn: false,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            const {token, fullName, email, role} = action.payload
            state.token = token
            state.user = {fullName, email ,role}
            state.isLoggedIn = true

            localStorage.setItem('token',token)
            localStorage.setItem('user',JSON.stringify({ fullName,email,role}))
        },
        logout: (state) => {
            state.token = null
            state.user = null
            state.isLoggedIn = false
            localStorage.removeItem('token')
            localStorage.removeItem('user')
        },
    },
});

export const {setCredentials, logout} = authSlice.actions
export default authSlice.reducer
