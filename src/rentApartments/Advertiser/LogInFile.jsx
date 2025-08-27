import { useDispatch, useSelector } from "react-redux";
import { logIn } from "../../api";
import { setCurrentAdvertiser, setToken } from "../Redux/Actions";
import '../Style/LogIn.css';
import swal from "sweetalert";
import { useNavigate } from "react-router";

export const LogIn = () => {

    const dis = useDispatch();
    const nav = useNavigate()

    const logInFunc = (e) => {
        e.preventDefault();

        const advertiser = {
            email: e.target[0].value,
            password: e.target[1].value
        };

        logIn(advertiser)
            .then(x => {
                dis(setCurrentAdvertiser(x.data.user));
                dis(setToken(x.data.token));
                swal("Welcome! You have successfully logged in!", " Please note that your login is valid for a half an hour!", "success")
                nav('/AllApartments')
            })
            .catch(x => {
                
                if (x.response.status == 404) {
                    swal("You are not registered in the system.", " You will be redirected to the registration page.", "error")
                    nav('/signIn')
                }
                
                console.log((x));
                swal("error", x.response.data.error, "error")
            });
    };

    return (
        <div className="login-container">
            <h1 className="login-title">Log in file</h1>
            <form className="login-form" onSubmit={(e) => logInFunc(e)}>
                <label className="login-label">Enter Email</label>
                <br />
                <input className="login-input" type="email" placeholder="Email" required />
                <br /><br />
                <label className="login-label">Enter Password</label>
                <br />
                <input className="login-input" type="password" placeholder="Password" required />
                <br />
                <input type="submit" value="log in" />
            </form>
        </div>
    );
};