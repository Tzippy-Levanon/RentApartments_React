import { Provider } from "react-redux"
import { LogIn } from "../Advertiser/LogInFile"
import myStore from "../Redux/Store"
import { SignIn } from "../Advertiser/SignInFile"
import { AddCategory } from "../Category/AddCategory"
import { AllCategories } from "../Category/AllCategories"
import { GetApartments } from "../Apartment/GetApartments"
import { AddCity } from "../City/AddCity"
import { AllCities } from "../City/AllCities"
import { AddApartment } from "../Apartment/AddApartment"
import { BrowserRouter } from "react-router-dom"
import { Nav } from "../Routing/Nav"
import { Routing } from "../Routing/Routing"

export const Main = () => {
    return <>
        <Provider store={myStore}>
            <BrowserRouter>
                {/* <LogIn></LogIn>
                <br />
                <SignIn></SignIn>
                <br />
                <AddCity></AddCity>
                <br />
                <AllCities></AllCities>
                <br />
                <AddCategory></AddCategory>
                <br />
                <AllCategories></AllCategories>
                <br />
                <GetApartments></GetApartments>
                <br />
                <AddApartment></AddApartment> */}
                <Nav></Nav>
                <Routing></Routing>
            </BrowserRouter>
        </Provider>
    </>
}