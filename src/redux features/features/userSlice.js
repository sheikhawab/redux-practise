import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUser = createAsyncThunk(
  "users/fetchUsers", // Action type (this is used internally)
  // ye action bataye jty hain
  async () => {
    const response = await axios.get("https://fakestoreapi.com/users");
    return response.data;
  }
);

const initialState = {
  users: [],
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    // setusers : (state,action) => {
    //     state.users = true,
    //     state.loading= false
    // }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchUser.fulfilled, (state, action) => {
      (state.loading = false), (state.users = action.payload);
    });
    builder.addCase(fetchUser.rejected, (state, action) => {
      (state.loading = false), (state.error = action.error.message);
    });
  },
  // reducer:{} agr async operations hoon to extrareducer use
  // kerty hain to state achi manage kerta hai
});
// ye tb kerna hai jb normally reducers manage kerien gye
// export const {setproducts}= userSlice.actions;
export default userSlice.reducer;

// reducers aur extraReducers Redux Toolkit mein do alag-alag cheezein hain, aur dono ka use alag-alag situations mein hota hai. Inka main farq ye hai ki reducers apne local actions ko handle karte hain, jabki extraReducers async actions ko handle karte hain jo external sources (like API calls) se aati hain.

// 1. Reducers:
// Local Synchronous Actions ko handle karte hain.

// Ye reducers aap apne slice ke andar define karte hain aur ye action types ko handle karte hain jo aap apne components ya actions ke through dispatch karte hain.

// Ye ek synchronous process hota hai.

// Example:

// js
// Copy code
// const userSlice = createSlice({
//   name: 'user',
//   initialState: { users: [], loading: false },
//   reducers: {
//     // Local action to set users
//     setUsers: (state, action) => {
//       state.users = action.payload;  // Setting the users in state
//     },
//     setLoading: (state, action) => {
//       state.loading = action.payload;  // Setting loading status
//     }
//   }
// });
// In this example, setUsers aur setLoading synchronous actions hain, jisme state ko directly update kiya jaata hai.

// 2. extraReducers:
// Async Actions ko handle karte hain, jo external sources (API calls, asynchronous data fetching) se aati hain.

// Ye automatically action types (pending, fulfilled, rejected) ko handle karta hai jab aap createAsyncThunk ka use karte hain.

// extraReducers ko aap un cases mein use karte hain jab aapko async operations ko handle karna ho.

// Example:

// js
// Copy code
// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import axios from 'axios';

// // Async action using createAsyncThunk
// export const fetchUsers = createAsyncThunk(
//   'user/fetchUsers',
//   async () => {
//     const response = await axios.get('https://fakestoreapi.com/users');
//     return response.data; // The response data will be passed to extraReducers
//   }
// );

// const userSlice = createSlice({
//   name: 'user',
//   initialState: { users: [], loading: false, error: null },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchUsers.pending, (state) => {
//         state.loading = true;  // Set loading to true when fetch starts
//       })
//       .addCase(fetchUsers.fulfilled, (state, action) => {
//         state.users = action.payload;  // Set users with fetched data
//         state.loading = false;          // Set loading to false after successful fetch
//       })
//       .addCase(fetchUsers.rejected, (state, action) => {
//         state.loading = false;        // Set loading to false if fetch fails
//         state.error = action.error.message;  // Store the error message
//       });
//   }
// });
// In this example, extraReducers handles the async actions:

// pending: Jab async operation start hota hai (loading state).

// fulfilled: Jab async operation successful hota hai (data fetched).

// rejected: Jab async operation fail hota hai (error).

// Key Differences:
// Aspect	Reducers	extraReducers
// Type	Synchronous actions (local actions)	Asynchronous actions (API calls, async operations)
// Usage	Local state ko update karne ke liye, directly reducers ko dispatch kiya jaata hai	Async operations ko handle karne ke liye (e.g., fetching data)
// State Update	Directly state ko update karte hain (sync)	Async action ke states ko manage karte hain (pending, fulfilled, rejected)
// Action Handling	Directly actions ko handle karte hain jo slice ke ander defined hote hain	createAsyncThunk se actions ko handle karte hain
// Example	Setting users, toggling a value (like true/false)	Handling API calls (fetching users from an API)

// Conclusion:
// reducers wo actions hain jo sync hote hain aur local state ko directly update karte hain.

// extraReducers wo actions hain jo async operations handle karte hain, jaise API calls, aur ye action types ko manage karte hain (pending, fulfilled, rejected).

// Isliye, agar aap local synchronous actions handle kar rahe hain, to reducers use karen, aur agar aapko async actions manage karni hain (like API calls), to extraReducers ka use karen.
