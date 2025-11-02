import { useState, useEffect, createContext, useContext } from "react";

//createContext ah initial value set pannaum da :
const AuthCtx = createContext(null);
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

//First AuthProvider ah first export panurom :
export function AuthProvider({ children }) {
  //First initial ah use data irundha kudka soluree illa null ah irukanum :
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  //same thing as like that user :
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  // useEffect(()=> {

  //     if(token) localStorage.setItem("token" , JSON.stringify(token));
  //     else localStorage.removeItem("token");
  //     // console.log(data.token)
  // }, [token]);

//   useEffect(() => {
//     try {
//       if (token && typeof token === "string") {
//         localStorage.setItem("token", token); // don't stringify again!
//       } else {
//         localStorage.removeItem("token");
//       }
//     } catch (e) {
//       console.error("Storage error:", e);
//       localStorage.clear(); // optional fallback
//     }
//   }, [token]);

    useEffect(() => {

        if (token) localStorage.setItem("token", token);
        else localStorage.removeItem("token");

    }, [token]);



  //Signup kana function idhu :
  async function signup({ name, email, password }) {
    const r = await fetch(`${API_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.message || "Signup Failed");
    setUser(data.user);
    console.log("TOKEN VALUE:", data.token);
    setToken(data.token);
  }

  //Login kana function idhu :
  async function login({ email, password }) {
    const r = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.message || "Login Failed");
    setUser(data.user);
    setToken(data.token);
  }

  //Logout kana function idhu :
  async function logout() {
    setUser(null);
    setToken("");
  }

//   async function authFetch(path , options={}) {
    
//     const r = await fetch(`${API_URL}${path}` , {
//         ...options,
//         headers:{
//             "Content-Type": "application/json",
//             ...(options.headers ||  {}),
//             ...API_URL(token ? {Authorization: `Bearer ${token}`} : {})
   
//         }
//     });
//     return r;

//   }
    async function authFetch(path, options = {}) {
        // show exact headers for debugging
        console.log("Current token value:", token);

        const headers = {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        };

        if (token) headers.Authorization = `Bearer ${token}`;
        console.log("AuthFetch headers:", headers);

        const r = await fetch(`${API_URL}${path}`, {
        ...options,
        headers,
        });

        return r;
    }




  return (
    //idhu Parent
    <AuthCtx.Provider value={{ user, token, signup, login, logout, authFetch }}>
      {children}
    </AuthCtx.Provider>
  );
}

//useContextr ah export panuree da macha okeu va da :
export const useAuth = () => useContext(AuthCtx);
