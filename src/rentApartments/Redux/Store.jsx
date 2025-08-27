import { createStore } from "redux";
import { produce } from 'immer'

const initialState = {
    arrApartments: [],
    currentAdvertiser: {},
    myToken: "",
    cities: [],
    categories: [],
    currentApart: {},
}

export const Reducer = produce((state, action) => {
    switch (action.type) {
        case 'SET_CURRENT_ADVERTISER':
            state.currentAdvertiser = action.payload
            break;
        case 'SET_TOKEN':
            state.myToken = action.payload
            break;
        case 'SET_APARTMENTS':
            state.arrApartments = action.payload
            break;
        case 'SET_CITIES':
            state.cities = action.payload
            break;
        case 'SET_CATEGORIES':
            state.categories = action.payload
            break;
        case 'ADD_APARTMENT':
            state.arrApartments.push(action.payload)
            break;
        case 'DELETE_APARTMENT':
            state.arrApartments.splice(action.payload, action.payload + 1)
            break;
        case 'SET_CURRENT_APARTMENT':
            state.currentApart = action.payload
            break;
        default:
            break;
    }
}, initialState)

const myStore = createStore(Reducer)
window.store = myStore
export default myStore;