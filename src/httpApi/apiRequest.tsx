import api from "httpApi";

export const login = (body = {}) => {
    try {
        return api.post('/user/login', body)
    } catch (err) {
        console.log("error", err)
    }
}


export const logout = async (body = {}) => 
    api.post('/user/logout', body)

export const deleteAccountAPI = async (body = {}) => 
    api.post('/user/delete', body)

export const register = async (body = {}) =>
    api.post('/user/create', body)


export const resetPassword = async (body = {}) =>
    api.post('/user/requestResetPassword', body)


export const cabinetList = async (body = {}, params = {}) => {
    // console.log("pares____________>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>)
    return api.post('/cabinet/list', body, { params })
}


export const cabinetListFilter = async (body = {}) =>
    api.post('/cabinet/filters', body)


export const productDetail = async (body = {}) =>
    api.post('/cabinet/detail', body)



export const accountDetail = async (body = {}) =>
    api.post('/user/updateAccount', body)


export const productList = async (body = {}, page = 1) =>
    api.post('/cabinet/shop', body)

export const saveAsQuotation = async (body = {}) =>
    api.post('/quotation/requestQuotation', body)


export const quotationList = async (body = {}) =>
    api.post('/quotation/list', body)


export const finalizeQuotation = async (body = {}) =>
    api.post('/quotation/finalized', body)


export const quotationItems = async (body = {}) =>
    api.post('/quotation/items', body)


export const quotationDelete = async (body = {}) =>
    api.post('/quotation/delete', body)


export const updateQuotation = async (body = {}) => { 

   return api.post('/quotation/update', body)
}


export const address = async (body = {}) =>
    api.post('/user/requestEditAddress', body)


export const billingAddress = async (body = {}) =>
    api.post('/user/updateBillingAddress', body)


export const updateState = async (body = {}) =>
    api.post('/user/updateOrderReview', body)


export const shippingAddress = async (body = {}) =>
    api.post('/user/updateShippingAddress', body)


export const editAccount = async (body = {}) =>
    api.post('/user/requestEditAccount', body)


export const getCart = async (body = {}) =>
    api.post('/user/cart', body)


export const emptyCart = async (body = {}) =>
    api.post('/user/cartEmpty', body)


export const emailCart = async (body = {}) =>
    api.post('/user/emailCart', body)

export const emailQuotation = async (body = {}) =>
    api.post('/quotation/quoteEmail', body)

export const checkout = async (body = {}) =>
    api.post('/checkout/requestCheckoutAddress', body)


export const addToCart = async (body = {}) =>
    api.post('/user/addToCart', body)



export const removeCartItem = async (body = {}) =>
    api.post('/user/removeCartItem', body)


export const updateCart = async (body = {}) =>
    api.post('/user/updateCart', body)


export const applyCoupon = async (body = {}) =>
    api.post('/checkout/applyCoupon', body)

export const removeCoupon = async (body = {}) =>
    api.post('/checkout/removeCoupon', body)


export const quotationItemDelete = async (body = {}) =>
    api.post('/quotation/itemDelete', body)


export const paymentInfo = async (body = {}) =>
    api.post('/checkout/processOrder', body)


export const repayment = async (body = {}) =>
    api.post('/checkout/repayment', body)


export const faqList = (body = {}) =>
    api.post('/account/faqList', body)


export const orderList = (body = {}) =>
    api.post('/user/orders', body)


export const orderDetail = (body = {}) =>
    api.post('/user/orderDetail', body)

export const orderCancel = (body = {}) =>
    api.post('user/orderCancel', body)


export const clearCheckout = async (body = {}) =>
    api.post('/checkout/clearSessionAfterCheckout', body)