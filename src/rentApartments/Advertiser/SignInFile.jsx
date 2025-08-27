import { useDispatch, useSelector } from "react-redux";
import { setCurrentAdvertiser, setToken } from "../Redux/Actions";
import { signIn } from "../../api";
import swal from "sweetalert";
import { useNavigate } from "react-router";
import '../Style/LogIn.css';

export const SignIn = () => {

    const dis = useDispatch()
    const user = useSelector(s => s.currentAdvertiser)
    const nav = useNavigate()

    const SignInFunc = (e) => {
        e.preventDefault();

        const advertiser =
        {
            email: e.target[0].value,
            password: e.target[1].value,
            phone: e.target[2].value,
            anotherPhone: e.target[3].value,
            arrApartments: []
        }

        signIn(advertiser)
            .then(x => {
                dis(setCurrentAdvertiser(x.data.advertiser))
                dis(setToken(x.data.token))
                swal("Welcome", "you have successfully logged in.", "success")
                nav('/AllApartments')
            })
            .catch(x => alert(x))
    }

    return <>
            <div className="login-container">

        <h1 className="login-title">SignIn File</h1>
        <form className="login-form" onSubmit={(e) => SignInFunc(e)}>
            <label htmlFor="email" className="login-label">Enter Email</label>
            <br /><br />
            <input type="email" className="login-input" placeholder="email" required />
            <br /><br />
            <label htmlFor="password" className="login-label">Enter Password</label>
            <br /><br />
            <input type="password" className="login-input" placeholder="password" required />
            <br /><br />
            <label htmlFor="phone" className="login-label">Enter Phone</label>
            <br /><br />
            <input type="text" className="login-input" placeholder="phone" required />
            <br /><br />
            <label htmlFor="anotherPhone" className="login-label">Enter Another Phone</label>
            <br /><br />
            <input type="text" className="login-input" placeholder="another phone" />
            <br /><br />
            <input type="submit" value="Sign in" />
        </form>
        </div>
    </>
}