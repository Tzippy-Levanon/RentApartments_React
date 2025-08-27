import { useDispatch, useSelector } from "react-redux"
import { getAllApartments, getAllCategories, getAllCities, getApartmentById, updateApartment } from "../../api"
import { setArrApartments, setCategories, setCities, setCurrentApart } from "../Redux/Actions"
import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react"
import swal from "sweetalert"

export const UpdateApartment = () => {

    const dis = useDispatch()
    const apartList = useSelector(s => s.arrApartments)
    const cityList = useSelector(s => s.cities)
    const catList = useSelector(s => s.categories)
    const currentAdver = useSelector(s => s.currentAdvertiser)
    const token = useSelector(s => s.myToken)
    const currentApart = useSelector(s => s.currentApart)
    const [apartment, setApartment] = useState()
    const [image1, setImage1] = useState()
    const params = useParams()
    const { id } = params
    const nav = useNavigate()

    const upAp1 = (e) => {
        e.preventDefault()

        let category = catList.find(x => x.categoryName == e.target[2].value)._id
        let city = cityList.find(x => x.cityName == e.target[3].value)._id
        let formData = new FormData()
        console.log(category, city);

        formData.append("_id", currentApart._id)
        formData.append("apartmentName", e.target[0].value)
        formData.append("description", e.target[1].value)
        formData.append("categoryCode", category)
        formData.append("cityCode", city)
        formData.append("address", e.target[4].value)
        formData.append("numBeds", e.target[5].value)
        formData.append("price", e.target[6].value)
        formData.append("more", e.target[7].value.split(','))

        if (image1)
            formData.append("pic", image1)
        formData.append("advertiserCode", currentAdver._id)

        console.log(formData);

        updateApartment(currentAdver._id, formData, token)
            .then(x => {
                swal("apartment: " + e.target[0].value, "was update successfully!", "success")
                nav('/AllApartments')
            })
            .catch(x => {
                console.log(currentAdver._id, formData, token);
                swal("error", x.response.data, "error")
                // swal("error", x.response.data.message, "error")
                console.log(x);
            })
    }

    const upAp = (e) => {
        e.preventDefault()
        console.log("*************", currentApart);
        console.log(catList, cityList);

        let category = catList.find(x => x.categoryName == e.target[2].value)._id
        let city = cityList.find(x => x.cityName == e.target[3].value)._id
        console.log(category, city);

        const newApart = {
            _id: currentApart._id,
            apartmentName: e.target[0].value,
            description: e.target[1].value,
            categoryCode: category,
            cityCode: city,
            address: e.target[4].value,
            numBeds: e.target[5].value,
            price: e.target[6].value,
            more: [e.target[7].value],
            pic: e.target[8].value,
            advertiserCode: currentAdver._id
        }
        console.log("newapartment", newApart);

        updateApartment(currentAdver._id, newApart, token)
            .then(x => {
                // dis(addApartment(newApart))
                alert("update " + newApart.apartmentName + "succeed")
                nav('/allApartments')
            })
            .catch(err => {
                console.log(err)
                alert(err.message)
            })

    }

    useEffect(() => {

        getApartmentById(id)
            .then(x => {
                dis(setCurrentApart(x.data))
                //    setApartment(x.data)

                //    setApartment( apartment.find(x=>x._id==id))
                console.log("^^^^^^^^^", x.data);
                return null
            })
            .catch(err => {
                console.log(err)
                console.log("^^", err);
                return null
            })

        getAllApartments()
            .then(x => {
                dis(setArrApartments(x.data))
                console.log(x.data)
                return null
            })

            .catch(err => {
                console.log(err)
                return null
            })
        console.log("aaa", apartment)

        // setApartment(apartList.filter(x=>x._id==id))
        // console.log("sss", apartList.filter(x => x._id == id), id, apartList)
        getAllCities()
            .then(x => {
                dis(setCities(x.data))
                return null
            })
            .catch(err => {
                console.log(err)
                return null
            })

        getAllCategories()
            .then(x => {
                dis(setCategories(x.data))
                return null
            })
            .catch(err => {
                console.log(err)
                return null
            })

    }, [])

    return <>
        <form onSubmit={(e) => upAp1(e)}>
            <label htmlFor="nameA">Enter Apartment Name:</label>
            <br></br>
            {<input id="nameA" type="text" defaultValue={currentApart.apartmentName}></input>}
            <br></br>

            <label htmlFor="description">Enter Description:</label>
            <br></br>
            {currentApart && <input id="description" type="text" defaultValue={currentApart.description}></input>}
            <br></br>

            <label htmlFor="category">Select Category:</label>
            <br></br>
            {currentApart.categoryCode && <select id="category">
                <option>{currentApart.categoryCode.categoryName}</option>
                {catList && catList.map((l) => (
                    <option key={l.categoryName}>{l.categoryName}</option>
                ))}
            </select>}
            <br></br>

            <label htmlFor="city">Select City:</label>
            <br></br>
            {currentApart.cityCode && <select id="city">
                <option defaultValue>{currentApart.cityCode.cityName}</option>
                {cityList && cityList.map((l) => (
                    <option key={l.cityName}>{l.cityName}</option>
                ))}
            </select>}
            <br></br>

            <label htmlFor="address">Enter Address:</label>
            <br></br>
            {currentApart && <input id="address" type="text" defaultValue={currentApart.address}></input>}
            <br></br>
            <label htmlFor="numBeds">Enter Num Of Beds:</label>
            <br></br>

            {currentApart && <input id="numBeds" type="number" defaultValue={currentApart.numBeds}></input>}
            <br></br>
            <label htmlFor="price">Enter Price:</label>
            <br></br>

            {currentApart && <input id="price" type="number" defaultValue={currentApart.price}></input>}
            <br></br>
            <label htmlFor="more">Enter More Things:</label>

            <br></br>
            {currentApart && <input id="more" type="text" defaultValue={currentApart.more}></input>}
            <br></br>

            <label htmlFor="pic">Enter Apartment Pic:</label>
            <br></br>
            {currentApart && <img src={`http://localhost:3001${currentApart.pic}`}></img>}
            <br />
            <input type="file" onChange={(e) => setImage1(e.target.files[0])} />
            <br></br>

            <input type="submit" value="update" />
        </form>
    </>
}