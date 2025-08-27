import { useEffect, useState } from "react"
import { getAllApartments, getAllCategories, getAllCities, getApartmentByAdvertiser, getApartmentByBeds, getApartmentByCategory, getApartmentByCity, getApartmentById, getApartmentByPrice } from "../../api"
import { ShowApartments } from "./ShowApartments"
import { useDispatch, useSelector } from "react-redux"
import { setArrApartments, setCategories, setCities } from "../Redux/Actions"
import { useNavigate } from "react-router"


export const GetApartments = () => {

    const [list, setList] = useState()
    const [type, setType] = useState()
    const [type1, setType1] = useState()
    const [type2, setType2] = useState()
    const [type3, setType3] = useState()
    const [type4, setType4] = useState()
    const dis = useDispatch()
    const apartList = useSelector(s => s.arrApartments)
    const catList = useSelector(s => s.categories)
    const cityList = useSelector(s => s.cities)
    const currentAdver = useSelector(s => s.currentAdvertiser)
    const nav = useNavigate()
    const token = useSelector(s => s.myToken)

    useEffect(() => {
        getAllApartments()
            .then(x => {
                dis(setArrApartments(x.data))
                setList(x.data)
                console.log(x.data);
                console.log(list);
            })
            .catch(err => {
                console.log(err);
            })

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
            })
            .catch(err => {
                console.log(err);
            })

        // getApartmentByAdvertiser()
        //     .then(x => {
        //         // dis(setArrApartments(x.data))
        //         setList(x.data)
        //         console.log(x.data);
        //         console.log(list);
        //     })
        //     .catch(err => {
        //         console.log(err);
        //     })
    }, [])

    // Use useEffect to trigger filtering when type1 or type2 changes
    useEffect(() => {
        if (type1 && type2) {
            getByNumBeds();
        }
    }, [type1, type2]);

    const GetAll = () => {

        getAllApartments()
            .then(x => {
                setList(x.data)
                console.log(x.data);
                console.log(list);
            })
            .catch(err => {
                console.log(err);
            })
    }

    const GetById = (e) => {
        e.preventDefault()
        console.log(e.target.value);

        getApartmentById(e.target.value)
            .then(x => {
                setList(x.data)
                console.log(list);
            })
            .catch(err => {
                console.log(err);
            })
    }

    const getByNumBeds = () => {
        if (!type1)
            setType1("equal to");
        let comparisonValue = 0;
        comparisonValue = type1 === "less than" ? -1 : type1 === "more than" ? 1 : 0;

        getApartmentByBeds(type2, comparisonValue)
            .then(response => {
                setList(response.data); // Update the list with the new filtered data
            })
            .catch(err => {
                console.error(err);
            });
    };

    const GetByCategory = (e) => {
        console.log(e);
        e.preventDefault()
        // const category = catList.find(x => x.categoryName == e.target.value)._id
        // console.log(category);
        getApartmentByCategory(e.target.value)
            .then(x => {
                setList(x.data)
                console.log(list);
            })
            .catch(err => {
                console.log(err);
            })
    }

    const getByCity = (e) => {
        e.preventDefault();
        console.log("event", e.target.value);

        getApartmentByCity(e.target.value)
            .then(x => {
                setList(x.data)

            })
            .catch(err => {
                console.log(err)
            })
    }

    const getByAdvertiser = (id) => {

        getApartmentByAdvertiser(id, token)
            .then(x => {
                setList(x.data)
                console.log(list);
            })
            .catch(err => {
                console.log(err)
            })
    }

    const getByPrice = () => {
        if (!type1)
            setType3("equal to")
        let x = 0
        type3 == "less than" ? x = -1 : type3 == "more than" ? x = 1 : x = 0
        console.log("type3\n", type3, "\ntype4\n", type4, "\nx\n", x);

        getApartmentByPrice(type4, x)
            .then(x => {
                setList(x.data)
            })
            .catch(err => {
                console.log(err)
            })
    }



    return <>
        <div class="filter-section">
            <br /><br />
            <h1>Filters🔍🔎</h1>
            <select onChange={e => setType(e.target.value)}>
                <option defaultValue>choose a type of a filter</option>
                <option>select all</option>
                {/* <option>select by code</option> */}
                <option>select by city</option>
                <option>select by category</option>
                {/* <option>select by advertiser</option> */}
                <option>select by price</option>
                <option>select by number of beds</option>
            </select>
            <br />

            {type == "select all" && setList(apartList)}
            {type == "select all" && setType("")}

            {type == "select by code" && <select onChange={(e) => GetById(e)}>
                <option defaultValue>choose the code that you want from the list</option>
                {apartList && apartList.map((l) => (
                    <option key={l._id}>{l._id}</option>
                ))}
            </select>}

            {type == "select by city" && <select onChange={(e) => getByCity(e)}>
                <option defaultValue>choose the city that you want from the list</option>
                {cityList && cityList.map((c) => (
                    <option value={c._id}>{c.cityName}</option>
                ))}
            </select>}

            {type == "select by category" && <select onChange={(e) => GetByCategory(e)}>
                <option defaultValue>choose the category that you want from the list</option>
                {catList && catList.map((c) => (
                    <option value={c._id}>{c.categoryName}</option>
                ))}
            </select>}

            {type == "select by price"
                && <input type="number" placeholder="the price that you want" onInput={(e) => { setType4(e.target.value); getByPrice() }}></input>}
            {type == "select by price" && <select onChange={(e) => {
                setType3(e.target.value);
                console.log(e.target.value);
                getByPrice()
            }}>
                <option defaultValue>choose type</option>
                <option>equal to</option>
                <option>more than</option>
                <option>less than</option>
            </select>}

            {type == "select by number of beds"
                && <input type="number" min="0" placeholder="the number of beds that you want" onChange={(e) => { setType2(e.target.value); getByNumBeds() }}></input>}
            {type == "select by number of beds" && <select onChange={(e) => {
                setType1(e.target.value);
                getByNumBeds()
            }}>
                <option defaultValue>choose type</option>
                <option>equal to</option>
                <option>more than</option>
                <option>less than</option>
            </select>}
        </div>
        <br /><br />
        {currentAdver._id && <input type="button" value="your apartments" onClick={() => getByAdvertiser(currentAdver._id)}></input>}

        {list && list.map(x => <ShowApartments apartment={x} key={x._id}></ShowApartments>)}
    </>
}
