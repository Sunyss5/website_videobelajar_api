import "../assets/styles/main.css";
import FormRegister from "../components/FormRegister";
import NavbarAuth from "../components/NavbarAuth";

export default function Register() {
    return(
        <>
        <NavbarAuth></NavbarAuth>
        <FormRegister></FormRegister>
        </>
    )
}