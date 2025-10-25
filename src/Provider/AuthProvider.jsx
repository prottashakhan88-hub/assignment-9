import React, { createContext, useEffect, useState } from 'react';
import app from "../Firebase/Firebase.config";
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, updateProfile } from "firebase/auth";

const auth = getAuth(app);
const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null );
   const [loading, setLoading] = useState(true);
    console.log(loading, user)
    const createUser = (email, password) => {

        return createUserWithEmailAndPassword(auth, email, password);
    };

    const signIn = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };
   
    const updateUser = (updateData) => {
        return updateProfile(auth.currentUser, updateData);
    }


    useEffect(() => {
       const unsubscribe = onAuthStateChanged(auth,(currentUser) =>{
          setUser(currentUser);
          setLoading(false);
        });
        return () =>{
            unsubscribe();
        }
    },[]);
    const authData = {
        user,
        setUser,
        createUser,
        signIn,
        loading,
        setLoading,
        updateUser,


    };
    return <AuthContext value={authData}>{children}</AuthContext>
};

export default AuthProvider;