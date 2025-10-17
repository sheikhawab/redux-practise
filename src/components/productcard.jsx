import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux features/features/productSlice";

const Productcard = () => {
  // Access Redux state
  const { products, loading, error } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  // Dispatch action to fetch products
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Loading and error handling
  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      {products && products.length > 0 ? (
        products.map((product) => (
          <div
            key={product.id}
            style={{
              margin: "10px",
              display: "flex",
              flexDirection: "column",
              width: "100%",
              maxWidth: "400px",
              borderRadius: "12px",
              border: "1px solid #f1f5f9",
              backgroundColor: "#fff",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
          >
            <a
              style={{
                position: "relative",
                margin: "3px",
                marginTop: "3px",
                height: "240px",
                overflow: "hidden",
                borderRadius: "12px",
              }}
              href="#"
            >
              <img
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
                src={product.image}
                alt="product image"
              />
              <span
                style={{
                  position: "absolute",
                  top: "0",
                  left: "0",
                  margin: "8px",
                  backgroundColor: "rgba(0, 0, 0, 0.7)",
                  color: "white",
                  padding: "5px",
                  fontSize: "12px",
                  borderRadius: "9999px",
                }}
              >
                39% OFF
              </span>
            </a>
            <div style={{ marginTop: "16px", padding: "0 20px 20px" }}>
              <a href="#">
                <h5
                  style={{
                    fontSize: "20px",
                    fontWeight: "600",
                    color: "#1e293b",
                    letterSpacing: "0.5px",
                  }}
                >
                  {product.title}
                </h5>
              </a>
              <div
                style={{
                  marginTop: "8px",
                  marginBottom: "20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <p>
                  <span
                    style={{
                      fontSize: "24px",
                      fontWeight: "700",
                      color: "#1e293b",
                    }}
                  >
                    ${product.price}
                  </span>
                  <span
                    style={{
                      fontSize: "14px",
                      textDecoration: "line-through",
                      color: "#1e293b",
                    }}
                  >
                    $699
                  </span>
                </p>
                <div style={{ display: "flex", alignItems: "center" }}>
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      aria-hidden="true"
                      style={{ width: "20px", height: "20px", fill: "#FBBF24" }}
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  ))}
                  <span
                    style={{
                      marginLeft: "12px",
                      backgroundColor: "#FDE047",
                      padding: "2px 6px",
                      fontSize: "12px",
                      fontWeight: "600",
                      borderRadius: "9999px",
                    }}
                  >
                    {product.rating.rate}
                  </span>
                </div>
              </div>
              <a
                href="#"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px 20px",
                  backgroundColor: "#1e293b",
                  color: "white",
                  borderRadius: "8px",
                  textAlign: "center",
                  fontSize: "14px",
                  fontWeight: "500",
                  textDecoration: "none",
                  transition: "background-color 0.3s ease",
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginRight: "8px", width: "24px", height: "24px" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Add to cart
              </a>
            </div>
          </div>
        ))
      ) : (
        <p>No products available</p>
      )}
    </div>
  );
};

export default Productcard;
