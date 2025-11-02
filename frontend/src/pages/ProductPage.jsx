import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const productPage = () => {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    fetch(`${API_URL}/api/products/${id}`)
    .then(r => {
      if(!r.ok) throw new Error("Not Found");
      return r.json();

    })
    .then(data => setP(data))
    .catch(()=> setErr("Product Not Found...."))
    .finally(()=> setLoading(false))
  }, [id])


  return <div>{p?.title}</div>;
};

export default productPage;
