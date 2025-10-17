import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "./redux features/features/userSlice";
import { fetchProducts } from "./redux features/features/productSlice";
import Productcard from "./components/productcard";
import UseReducer from "./components/UseReducer";

function App() {
  const { users, loading, error } = useSelector((state) => state.users);
  const { products } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  useEffect(
    () => {
      dispatch(fetchUser());
    },
    [dispatch]
    // return()=>{
    //   dispatch ko cancle kr do
    // }
  // )
  // useEffect(() => {
  //   dispatch(fetchProducts());
  // });
  )
  return (
    <>
      <UseReducer />
      <h1>redux pratice</h1>
      <h3>
        {" "}
        jsx k andr return lagana hai ku k map kandr jsx retrun ho rha hai to
        react ko samjh nhi lg rhi k jsx hai ya k map return ho rha hai{" "}
      </h3>
      {/* <ul>
    {users.map((user)=>{
      return <li key={user.id}>{user.name.firstname}</li>;
    })}
  </ul> */}
      ///////////
      <ul>
        {users.map((user) => {
          <li key={user.id}>
            {user.name.firstname}
            {user.name.lastname}
          </li>;
        })}
      </ul>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name.firstname} {user.name.lastname}
          </li>
        ))}
      </ul>
      {/* {users.map((user)=>{
        <ul key={user.id}>
          <li>{user.name.firstname}</li>
        </ul>
      })} */}
      {/* {users.map((key,index)=>{
        <ul key={index}>
          <li>{key.name.firstname}</li>
        </ul>
      })} */}
      <Productcard />
    </>
  );
}

export default App;

// import React from 'react'

// const App = () => {
//   const data = fetch('https://fakestoreapi.com/products')
//   .then(response => response.json())
//   .then(data => console.log(data))
//   .catch(err => console.log(err))

  
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default App
