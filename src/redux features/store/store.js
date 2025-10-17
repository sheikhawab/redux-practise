import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userSlice from '../features/userSlice'
import productSlice from '../features/productSlice'
const totalReducer = combineReducers({
    // yahan ayein gye humarey reducers jo sb hogye
    // keyExample: exampleReducer,
    // keyExample2: exampleReducer2,
    users: userSlice,
    products: productSlice
    // user ya jo b nam likhna wo likhna hai wo call kerwana hai 
    // use
})


export const store = configureStore({
    reducer: totalReducer
}) 

// agr by chance ek reducer ho to 
// import { configureStore } from "@reduxjs/toolkit";
// import userSlice from '../features/userSlice';

// // Directly pass the single reducer
// export const store = configureStore({
//     reducer: {
//         // property: propertyReducer // No need to use combineReducers
//         user: userSlice // No need to use combineReducers
//     }
// });
