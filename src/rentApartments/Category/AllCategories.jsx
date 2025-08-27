import { useEffect, useState } from "react"
import { getAllCategories } from "../../api"
import { ShowCategory } from "./ShowCategory"
import { useSelector } from "react-redux"
import { Outlet, useNavigate } from "react-router"

export const AllCategories = () => {

    const [list, setList] = useState()
    const currentAdver = useSelector(s => s.currentAdvertiser)
    const nav = useNavigate()

    useEffect(() => {
        getAllCategories()
            .then(result => {
                setList(result.data)
                // alert("success!:)")
            })
            .catch(err => {
                console.log(err)
                alert(err)
            })

    }, [])

    return <>
        <h1>All Categories🗂️</h1>
        {list && list.map(x => <ShowCategory categoryName={x.categoryName}></ShowCategory>)}
        {currentAdver._id && <input type="button" value="add a category" onClick={() => nav('AddCategory')}></input>} 
        <Outlet></Outlet>

    </>
}