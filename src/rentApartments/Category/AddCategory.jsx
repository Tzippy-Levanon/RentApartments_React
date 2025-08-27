import { useSelector } from "react-redux";
import { addCategory } from "../../api";
import { useNavigate } from "react-router";
import swal from "sweetalert";

export const AddCategory = () => {

    const nav = useNavigate()
    const token = useSelector(s => s.myToken)
    const categories = useSelector(s => s.categories)

    const add = (e) => {
        e.preventDefault();
        
        const newCategory = {

            categoryName: e.target[0].value,
            // arrApartments: []

        }

        let category1 = categories.filter(f => f.categoryName == newCategory.categoryName)
        if (category1 && category1.length > 0)
            swal(newCategory.categoryName, "the category's name is allready exist in the system. each name of category can be in the system only once!", "error")
        else
            addCategory(newCategory, token)
                .then(success => {
                    swal(newCategory.categoryName, "successfully added", "success")
                    nav('/Categories')
                })
                .catch(err => {
                    alert(err)
                    console.log(err);
                })
    }

    return <>
        <h1>Add Category File</h1>
        <form onSubmit={(e) => add(e)}>
            <label htmlFor="nameC">📰Enter Category Name:</label>
            <br></br>
            <input id="nameC" type="text" placeholder="category"></input>
            <br></br>
            <input type="submit" value="add" />
        </form>
    </>
}