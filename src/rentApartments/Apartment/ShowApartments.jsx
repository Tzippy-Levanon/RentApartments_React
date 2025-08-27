import { useDispatch, useSelector } from "react-redux";
import { deleteApartment } from "../../api";
import { deleteA } from "../Redux/Actions";
import { useNavigate } from "react-router";
import '../Style/ShowApartments.css'; // import CSS file for styles
import { UpdateApartment } from "./UpdateApartment";
import { useState } from "react";


export const ShowApartments = ({ apartment }) => {

    const currentAdver = useSelector(s => s.currentAdvertiser);
    const token = useSelector(s => s.myToken);
    const dis = useDispatch();
    const nav = useNavigate();
    const [up, setUp] = useState()

    const check = () => {
        if (!currentAdver)
            return false
        if (currentAdver._id != apartment.advertiserCode._id)
            return false
        return true
    };

    const deleteApart = (id) => {

        deleteApartment(id, currentAdver._id, token)
            .then(x => {
                alert("delete succeded");
                dis(deleteA(id));
            })
            .catch(err => {
                console.log(err)
                alert(err.message)
            });
    };

    return (
        <div className="card apartment-card">
            <img src={`http://localhost:3001${apartment.pic}`} alt={apartment.apartmentName} />
            <div className="card-content">
                <h3 className="card-title">Apartment name:  {apartment.apartmentName}</h3>
                <h4>description: {apartment.description}</h4>
                <h4>Category:  {apartment.categoryCode.categoryName}</h4>
                <h4>City:  {apartment.cityCode.cityName}</h4>
                <h4>Address:  {apartment.address}</h4>
                <h4>Number of beds:  {apartment.numBeds}</h4>
                <h4>Price:  {apartment.price}</h4>
                <h4>More: {apartment.more[0]}</h4>
                <h4>Advertiser:  {apartment.advertiserCode.email}</h4>
                {check() && (
                    <>
                        <button className="btn-delete" onClick={() => deleteApart(apartment._id)}>Delete</button>
                        <button className="btn-update" onClick={() => nav(`/updateApartment/${apartment._id}`)}>Update</button>
                    </>
                )}
                {up && <UpdateApartment apartment={apartment}></UpdateApartment>}
            </div>
        </div>
    );
};