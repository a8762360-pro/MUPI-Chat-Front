import { createUserWithEmailAndPassword, getIdToken, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import  { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import axios from 'axios';
import { auth } from '../Firebase/Firebase';

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState("");
    // console.log(token)
    const [loading, setLoading] = useState(true);

    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const EmailPassLogin = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                try {
                    const idToken = await getIdToken(currentUser);
                    setToken(idToken);

                    const res = await axios.get(`https://mupicircle.vercel.app/users/${currentUser.email}`, {
                        headers: {
                            authorization: `Bearer ${idToken}`
                        }
                    });
                    console.log("MongoDB User Data:", res.data);
                    setUser(res.data); 
                } catch (error) {
                    console.error("Failed to fetch user profile from DB:", error);
                    setUser(currentUser); 
                } finally {
                    setLoading(false); 
                }
            } else {
                setUser(null);
                setToken("");
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    const AuthValue = {
        createUser,
        EmailPassLogin,
        loading,
        setLoading,
        user,
        setUser,
        logOut,
        token,
        setToken
    };

    return (
        <AuthContext.Provider value={AuthValue}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;