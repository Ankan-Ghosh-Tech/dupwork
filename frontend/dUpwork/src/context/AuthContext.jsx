import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const authContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {

        const storedUser =
            localStorage.getItem("user");

        return storedUser
            ? JSON.parse(storedUser)
            : null;
    });

    const [isAuthenticated, setIsAuthenticated] =
        useState(() => {

            return !!localStorage.getItem(
                "accessToken"
            );
        });

    useEffect(() => {

        if (user) {

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

        } else {

            localStorage.removeItem(
                "user"
            );
        }

    }, [user]);

    return (
        <authContext.Provider
            value={{
                user,
                setUser,
                isAuthenticated,
                setIsAuthenticated
            }}
        >
            {children}
        </authContext.Provider>
    );
};

export const UseAuth = () =>
    useContext(authContext);