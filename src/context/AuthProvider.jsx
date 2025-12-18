// import React, { createContext, useEffect } from 'react'
// import { useState } from 'react'
// import { getLocalStorage } from '../utils/localStorage'

// export const AuthContext = createContext()

// function AuthProvider({children}) {


//   const [userData, setUserData ] = useState(null)

//  useEffect(()=>{
//      const {employees, admin} = getLocalStorage()
//   setUserData({employees, admin})
//  },[])



//   return (
//     <div>
//         <AuthContext.Provider value ={userData}>
//                {children}
//         </AuthContext.Provider>
  
//     </div>
//   )
// }

// export default AuthProvider

// import React, { createContext, useEffect, useState } from "react";
// import { getLocalStorage, setLocalStorage } from "../utils/localStorage";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {

//   const [userData, setUserData] = useState({ employees: [], admin: [] });

//   useEffect(() => {
//     setLocalStorage()
//     const { employees, admin } = getLocalStorage();
//     setUserData({ employees, admin });
//   }, []);

//   return (
//     <AuthContext.Provider value={userData}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// import React, { createContext, useEffect, useState } from 'react'
// import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

// export const AuthContext = createContext()

// const AuthProvider = ({ children }) => {
//     // localStorage.clear()

//     const [userData, setUserData] = useState({employees:[], admin:[]})

//     useEffect(() => {
//         setLocalStorage()
//         const {employees, admin} = getLocalStorage()
//         setUserData(employees , admin)
//     }, [])
    
    

//     return (
//         <div>
//             <AuthContext.Provider value={[userData,setUserData]}>
//                 {children}
//             </AuthContext.Provider>
//         </div>
//     )
// }

// export default AuthProvider



import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    // localStorage.clear()

    const [userData, setUserData] = useState(null)

    useEffect(() => {
        setLocalStorage()
        const {employees} = getLocalStorage()
        setUserData(employees)
    }, [])
    
    

    return (
        <div>
            <AuthContext.Provider value={[userData,setUserData]}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider


// import React, { createContext, useEffect, useState } from 'react'
// import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

// export const AuthContext = createContext()

// const AuthProvider = ({ children }) => {

//   const [employees, setEmployees] = useState([])

//   useEffect(() => {
//     setLocalStorage()
//     const { employees } = getLocalStorage()
//     setEmployees(employees)
//   }, [])

//   return (
//     <AuthContext.Provider value={{ employees, setEmployees }}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export default AuthProvider
