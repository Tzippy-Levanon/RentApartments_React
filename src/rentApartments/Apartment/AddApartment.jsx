import { useDispatch, useSelector } from "react-redux"
import { addApartment, getAllApartments, getAllCategories, getAllCities } from "../../api"
import { addApartmentA, setArrApartments, setCategories, setCities } from "../Redux/Actions"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import swal from "sweetalert"

export const AddApartment = () => {

    const dis = useDispatch()
    const apartList = useSelector(s => s.arrApartments)
    const cityList = useSelector(s => s.cities)
    const catList = useSelector(s => s.categories)
    const currentAdver = useSelector(s => s.currentAdvertiser)
    const token = useSelector(s => s.myToken)
    const [image1, setImage1] = useState()
    const nav = useNavigate()

    useEffect(() => {
        getAllApartments()
            .then(x => {
                dis(setArrApartments(x.data))
                console.log(x.data);
            })
            .catch(err => {
                console.log(err);
            })

        getAllCategories()
            .then(x => {
                dis(setCategories(x.data))
                console.log(x.data);
            })
            .catch(err => {
                console.log(err);
            })

        getAllCities()
            .then(x => {
                dis(setCities(x.data))
                console.log(x.data);
            })
            .catch(err => {
                console.log(err);
            })
    }, [])

    const add = (e) => {
        e.preventDefault();

        let category = catList.find(x => x.categoryName == e.target[2].value)._id
        let city = cityList.find(x => x.cityName == e.target[3].value)._id
        let formdata = new FormData()

        formdata.append("apartmentName", e.target[0].value)
        formdata.append("description", e.target[1].value)
        formdata.append("categoryCode", category)
        formdata.append("cityCode", city)
        formdata.append("address", e.target[4].value)
        formdata.append("numBeds", e.target[5].value)
        formdata.append("price", e.target[6].value)
        formdata.append("more", e.target[7].value)
        formdata.append("pic", image1)
        formdata.append("advertiserCode", currentAdver._id)

        console.log("formdata", formdata);

        addApartment(formdata, token, currentAdver._id)
            .then(x => {
                dis(addApartmentA(formdata))
                swal(e.target[0].value, "seccessfully added", "success")
                nav('/allApartments')
            })
            .catch(err => {
                console.log(err)
                alert(err.message)
            })
    }

    const fileChange = (e) => {
        setImage1(e.target.files[0])
    }

    return <>
        <h1>Add Apartment</h1>
        <form onSubmit={(e) => add(e)}>
            <label htmlFor="nameA">📰Enter Apartment Name:</label>
            <br></br>
            <input id="nameA" type="text" placeholder="apartment name"></input>
            <br></br>

            <label htmlFor="description">📰Enter Description:</label>
            <br></br>
            <input id="description" type="text" placeholder="description"></input>
            <br /><br />

            <label htmlFor="category">📰Choose Category:</label>
            <br></br>
            <select >
                <option defaultValue>choose category</option>
                {catList && catList.map((l) => (
                    <option key={l._id}>{l.categoryName}</option>
                ))}
            </select>
            <br /><br />

            <label htmlFor="city">📰Choose City:</label>
            <br></br>
            <select >
                <option defaultValue>choose city</option>
                {cityList && cityList.map((l) => (
                    <option key={l._id}>{l.cityName}</option>
                ))}
            </select>
            <br /><br />

            <label htmlFor="address">📰Enter Address:</label>
            <br></br>
            <input id="address" type="text" placeholder="address"></input>
            <br /><br />

            <label htmlFor="numBeds">📰Enter Num Beds:</label>
            <br></br>
            <input id="numBeds" type="number" placeholder="num beds"></input>
            <br /><br />

            <label htmlFor="price">📰Enter Price:</label>
            <br></br>
            <input id="price" type="number" placeholder="price"></input>
            <br /><br />

            <label htmlFor="more">📰Enter More Information:</label>
            <br></br>
            <input id="more" type="text" placeholder="more information"></input>
            <br /><br />

            <label htmlFor="pic">📰Enter Pic:</label>
            <br></br>
            <input id="pic" type="file" placeholder="pic" onChange={(e) => fileChange(e)}></input>
            <br /><br />

            <input type="submit" value="add" />
        </form>
    </>
}