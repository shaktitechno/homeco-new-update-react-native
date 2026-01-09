import { createContext, Dispatch, FC, ReactNode, SetStateAction, useContext, useEffect, useState, } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from "react-native";
// import { getCart, login, logout,deleteAccountAPI } from "httpApi/apiRequest";
import { useQuery ,useQueryClient} from "@tanstack/react-query";
import Toast from 'react-native-simple-toast';
import { deleteAccountAPI, login, logout } from "../httpApi/apiRequest";

interface IGlobalContext {
    isLogged: boolean,
    isDelLogged: boolean,
    isLoading: boolean,
    isDarkMode: boolean,
    user?: { [s: string]: string } | null
    cartItems?: any
    setIsLoading: Dispatch<SetStateAction<boolean>>
    setCartItems: Dispatch<SetStateAction<never[]>>
    handleLogin: (s?: any) => void,
    handleLogout: (s?: any) => void,
    handleDeleteUser:(s?: any) => void,
    checkLogin: (s?: any) => void,
}
const GlobalContext = createContext<IGlobalContext>({
    isLogged: false,
    isDelLogged:false,
    isLoading: false,
    isDarkMode: false,
    user: null,
    cartItems: [],
    setIsLoading: () => { },
    setCartItems: () => { },
    handleLogin: () => { },
    handleLogout: () => { },
    handleDeleteUser: () => { },
    checkLogin: () => { },
});

const GlobalProvider: FC<{ children: ReactNode }> = ({ children }) => {
    const isDarkMode = useColorScheme() === 'dark';
    const [isLogged, setIsLogged] = useState(false);
    const [isDelLogged, setIsDelLogged] = useState(false);
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loginCheckCount, setLoginCheckCount] = useState(0);
    const [cartItems, setCartItems] = useState([]);
    const queryClient = useQueryClient()

    //console.log("cartItems", cartItems)

    const checkLogin = () => {
        setLoginCheckCount(p => p + 1)
    }


    const handleLogin = async (v?: any) => {
        try {

            setIsLoading(true)
            const userLogin = await login({
                username: v.email,
                password: v.password
            })
            if (!userLogin?.data.success) {
                Toast.show(userLogin?.data?.message, Toast.LONG);
            }
            if (userLogin?.data?.data?.token) {
                setIsLogged(true);
                setUser(userLogin.data.data)
                const jsonValue = JSON.stringify(userLogin.data.data);
                await AsyncStorage.setItem('user', jsonValue);
               
            }
        }
        catch (e) {
            console.log("error", e)
        } finally {
            setIsLoading(false)
        }
    }

    const handleLogout = async () => {
        try {
            setIsLoading(true)
            await logout()

            await AsyncStorage.clear();
            queryClient.removeQueries();
            setIsLogged(false)
            setIsLoading(false)
        } catch (err) {
            console.log("error", err)
        }

    }

    const handleDeleteUser = async () => {
        try {
            setIsDelLogged(true)
            const deteteAccount = await deleteAccountAPI()
            console.log("deteteAccount :",deteteAccount?.data)
            if (deteteAccount?.data.success) {
                // setIsLoading(true)
                await AsyncStorage.clear();
                queryClient.removeQueries();
                setIsDelLogged(false)
                Toast.show(deteteAccount?.data?.message, Toast.LONG);
                setIsLoading(false)
                setIsLogged(false)
            } else {
                Toast.show("Something went wrong! Pleas try again later", Toast.LONG);
            }
            
        } catch (err) {
            console.log("error", err)
        } finally {
            
            setIsDelLogged(false)
        }
    }

    useEffect(() => {
        (async () => {
            const u = await AsyncStorage.getItem('user');
            if (u) {
                setIsLogged(true);
                setUser(JSON.parse(u as string))
            } else {
                await AsyncStorage.removeItem('user');
                setIsLogged(false)
            }
        })()
    }, [loginCheckCount]);

    return (
        <GlobalContext.Provider value={{
            isLogged,
            isDelLogged,
            isLoading,
            isDarkMode,
            user,
            cartItems,
            setIsLoading,
            handleLogin,
            handleLogout,
            handleDeleteUser,
            checkLogin,
            setCartItems
        }}>
            {children}
        </GlobalContext.Provider>
    );
};

export default GlobalProvider;
export const useGlobalContext = () => useContext(GlobalContext);
