import { useEffect, useState } from "react"
import { getAllCities } from "../../api"
import { ShowCity } from "./ShowCity"
import { Outlet, useNavigate } from "react-router"
import { useDispatch, useSelector } from "react-redux"
import { setArrApartments } from "../Redux/Actions"

export const AllCities = () => {
    const [list, setList] = useState()
    const nav = useNavigate()
    const currentAdver = useSelector(s => s.currentAdvertiser)
    const dis = useDispatch()

    useEffect(() => {

        getAllCities()
            .then(result => {
                dis(setArrApartments(result.data))
                setList(result.data)
                // alert("success!:)")
            })
            .catch(err => {
                console.log(err)
                alert(err)
            })
    }, [])

    return <>
        <h1>All Cities 🏙️</h1>
        {list && list.map(x => <ShowCity cityName={x.cityName}></ShowCity>)}
        <br /><br />
        {currentAdver._id && <input type="button" value="add a city" onClick={() => nav('AddCity')}></input>}
        <Outlet></Outlet>
    </>
}