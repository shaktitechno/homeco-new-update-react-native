import { useQuery } from "@tanstack/react-query"
import { getCart } from "httpApi/apiRequest"


const useCartList = () => {
    return useQuery({
        queryKey: ["myCart"],
        queryFn: () => getCart().then(d => d.data.data),
        // enabled: false,
    })
}

export default useCartList;
