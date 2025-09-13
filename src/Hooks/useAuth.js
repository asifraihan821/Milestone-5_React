import { useEffect, useState } from "react";
import apiClient from "../services/api-client";


const useAuth = () => {
    const [user, setUser] = useState(null);
    const [errorMsg, setErrorMsg] = useState("");

    const getToken = () => {
        const token = localStorage.getItem("authTokens")
        return token ? JSON.parse(token):null;
    }

    const [authTokens, setAuthTokens] = useState(getToken());

    useEffect(() => {
        if (authTokens) fetchUserProfile();
    }, [authTokens])

    const handleApiError = (error, defaultMessage="Something went wrong? try again.") => { 
        if(error.response && error.response.data) {
                const errorMessage = Object.values(error.response.data).flat().join("\n");
            setErrorMsg(errorMessage);
            return{success: false, message: errorMessage};
            }
            setErrorMsg(defaultMessage);
             return{success: false, message: defaultMessage};
    }

    ///fetch user profile
    const fetchUserProfile = async () => {
        try{
            const response = await apiClient.get("/auth/users/me", {
                headers: {Authorization: `JWT ${authTokens?.access}`},
            });
            setUser((response.data));
        }catch(error) {
            console.log("Error Fetching User", error);
        }
    }


    //update user profile

    const updateUserProfile = async(data) => {
        setErrorMsg("")
        try{
            await apiClient.put("/auth/users/me/", data, {headers: {Authorization: `JWT ${authTokens.access}`}})
        }catch(error){
            return handleApiError(error);
        }
    }


        //login user
    const loginUser = async(userData) => {
        setErrorMsg("");
        try{
            const response = await apiClient.post("/auth/jwt/create/", userData
        );
        setAuthTokens(response.data);
        localStorage.setItem("authTokens", JSON.stringify(response.data));
        //after login set user
        await fetchUserProfile();
        }catch(error) {
            setErrorMsg( error.response.data?.detail);
        }
    };

    //register user
    const registerUser = async(userData) => {
        setErrorMsg("");
        try{
            await apiClient.post("/auth/users/", userData)
            return {success:true, message: "registration successful.Check your email. Redirecting..."};
        }catch(error){
            return handleApiError(error, "Registration failed. Try Again");
        }
    }

    // Change password
    const changePassword = async(data) => {
        setErrorMsg("");
        try{
            await apiClient.post("/auth/users/set_password/", data, {headers: {Authorization: `JWT ${authTokens.access}`},})
        }catch(error) {
            return handleApiError(error);
        }
    }

    //logout user
    const logoutUser = () => {
        setAuthTokens(null);
        setUser(null);
        localStorage.removeItem("authTokens");
    }

    return {user, errorMsg, loginUser, registerUser,logoutUser,updateUserProfile,changePassword };
}

export default useAuth;