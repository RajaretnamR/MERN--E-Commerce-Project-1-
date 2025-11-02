import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"

const Orders = () => {

  const {user, authFetch} = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    (async () => {
      const r = await authFetch("/api/orders/my");
      if(r.ok) setOrders(await r.json());
      setLoading(false);
    })();
  }, []);

   console.log(orders);

  if(!user) return <div>Login to view your orders</div>
  if(loading) return <div>Loading...</div>


  return (
    <div className="max-3-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>

      {orders.length === 0 && <p>No Order yet.</p>}

      <div className="space-y-3">
         {orders.map(o => (
           <div key={o._id}>
              <div>
                {new Date(o.createdAt).toLocaleString()}
              </div>
              <div>
                Items : {o.items.reduce((n, i) => n + i.qty, 0)} - Total {o.total}
              </div>
           </div>
         ))}
      </div>
    </div>
  )
}

export default Orders