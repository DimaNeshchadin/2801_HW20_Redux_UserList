import { createSlice } from "@reduxjs/toolkit";

const initialState = [
    { id: 1, name: 'Alice', email: 'alice@mail.com' },
    { id: 2, name: 'Mark', email: 'mark@mail.com' },
    { id: 3, name: 'Eduard', email: 'Eduard@mail.com' },
    { id: 4, name: 'Sofi', email: 'sofi@mail.com' },
    { id: 5, name: 'Bea', email: 'bea@mail.com' },
];

const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {},
});

export default userSlice.reducer;