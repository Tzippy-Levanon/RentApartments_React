export const setCurrentAdvertiser = (user) => {
    return { type: 'SET_CURRENT_ADVERTISER', payload: user }
}

export const setToken = (t) => {
    return { type: 'SET_TOKEN', payload: t }
}

export const setArrApartments = (apartments) => {
    return { type: 'SET_APARTMENTS', payload: apartments }
}

export const setCities = (cities) => {
    return { type: 'SET_CITIES', payload: cities }
}

export const setCategories = (categories) => {
    return { type: 'SET_CATEGORIES', payload: categories }
}

export const addApartmentA = (apartments) => {
    return { type: 'ADD_APARTMENT', payload: apartments }
}

export const deleteA = (apartments) => {
    return { type: 'DELETE_APARTMENT', payload: apartments }
}

export const setCurrentApart = (apartments) => {
    return { type: 'SET_CURRENT_APARTMENT', payload: apartments }
}