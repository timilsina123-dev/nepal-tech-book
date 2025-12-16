import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../service/authService";

interface handpickedItem {
  title: string;
  id: number;
  discountPrice: string;
  category: string;
  price: string;
  image: string;
  popularity?: string;
  description: string;
  ratings: string;
  quantity?: number;
}

interface AuthContextType {
  handpickedProducts: handpickedItem[];
  setHandpickedProducts: React.Dispatch<React.SetStateAction<handpickedItem[]>>;
  cart: handpickedItem[];
  setCart: React.Dispatch<React.SetStateAction<handpickedItem[]>>;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const useData = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useData must be used within an AuthProvider");
  }
  return context;
};
interface AuthProviderProps {
  children: React.ReactNode;
}
export const DataProvider = ({ children }: AuthProviderProps) => {
  const [handpickedProducts, setHandpickedProducts] = useState<
    handpickedItem[]
  >([]);
  const [cart, setCart] = useState<handpickedItem[]>([]);
  useEffect(() => {
    async function fetchProducts() {
      const res = await authApi.handpickedproducts();
      const data = res.data;

      setHandpickedProducts(data);
    }
    fetchProducts();
  }, []);
  const value = {
    handpickedProducts,
    setHandpickedProducts,
    cart,
    setCart,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
