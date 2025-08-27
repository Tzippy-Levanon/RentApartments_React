import { Routes, Route } from "react-router"
import { Home } from "../Home/Home"
import { LogIn } from "../Advertiser/LogInFile"
import { SignIn } from "../Advertiser/SignInFile"
import { GetApartments } from "../Apartment/GetApartments"
import { AllCities } from "../City/AllCities"
import { AllCategories } from "../Category/AllCategories"
import { UpdateApartment } from "../Apartment/UpdateApartment"
import { AddCity } from "../City/AddCity"
import { AddApartment } from "../Apartment/AddApartment"
import { AddCategory } from "../Category/AddCategory"

export const Routing = () => {

    return <>
        <Routes>
            <Route path="Home" element={<Home></Home>}></Route>
            <Route path="LogIn" element={<LogIn></LogIn>}></Route>
            <Route path="SignIn" element={<SignIn></SignIn>}></Route>
            <Route path="UpdateApartment/:id" element={<UpdateApartment></UpdateApartment>}></Route>
            <Route path="AllApartments" element={<GetApartments></GetApartments>}><Route path="Update/:id" element={<UpdateApartment></UpdateApartment>}></Route></Route>
            <Route path="Cities" element={<AllCities></AllCities>}><Route path="AddCity" element={<AddCity></AddCity>}></Route></Route>
            <Route path="Categories" element={<AllCategories></AllCategories>}><Route path="AddCategory" element={<AddCategory></AddCategory>}></Route></Route>
            <Route path="AddApartment" element={<AddApartment></AddApartment>}></Route>

            <Route path="" element={<Home></Home>}></Route>

        </Routes>
    </>
}