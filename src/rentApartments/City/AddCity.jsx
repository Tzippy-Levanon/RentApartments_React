import { useDispatch, useSelector } from "react-redux";
import { addCity, getAllCities } from "../../api";
import { useNavigate } from "react-router";
import swal from "sweetalert";
import { setArrApartments } from "../Redux/Actions";
import { useEffect } from "react";

export const AddCity = () => {

    const nav = useNavigate()
    const token = useSelector(s => s.myToken)
    const cities = useSelector(s => s.cities)
    const dis = useDispatch()

    const add = (e) => {
        e.preventDefault();

        const newCity = {
            cityName: e.target[0].value,
            // arrApartments: []
        }

        let city1 = cities.filter(f => f.cityName == newCity.cityName)
        if (city1 && city1.length > 0)
            swal(newCity.cityName, "the city's name is allready exist in the system. each name of city can be in the system only once!", "error")
        else
            addCity(newCity, token)
                .then(success => {
                    swal(newCity.cityName, "successfully added", "success")
                    nav('/Cities')
                })
                .catch(err => {
                    alert(err)
                    console.log(err);
                })
    }

    useEffect(() => {
        getAllCities()
            .then(result => {
                dis(setArrApartments(result.data))
                // setList(result.data)
                // console.log(cityList);
                // alert("success!:)")
            })
            .catch(err => {
                console.log(err)
                alert(err)
            })

    }, [])


    return <>
        <h1>Add City File</h1>
        <form onSubmit={(e) => add(e)}>
            <label htmlFor="nameC">📰Enter City Name:</label>
            <br></br>
            <input id="nameC" type="text" placeholder="city"></input>
            <br></br>
            <input type="submit" value="add" />
        </form>
    </>
}