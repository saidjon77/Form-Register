import React, { useCallback } from "react";
import { useSelector } from "react-redux";

const Volidation = () => {
  const { error } = useSelector((state) => state);

  const Error = useCallback(() => {
    return Object.keys(error).map((key) => {
      const massege = error[key].join(", ");
      return massege;
    });
  }, [error]);

  return (
    error != null &&
    Error().map((error) => {
      return (
        <div
          key={error}
          style={{
            backgroundColor: "rgba(255, 0, 0, 2)",
            color: "white",
            padding: "8px 15px",
            borderRadius: "8px",
            marginBottom: "10px",
          }}
          className="alert alert-danger"
          role="alert"
        >
          <span className="alert-link">{error}</span>
        </div>
      );
    })
  );
};

export default Volidation;
