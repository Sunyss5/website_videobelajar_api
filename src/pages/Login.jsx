import "../assets/styles/main.css";
import FormLogin from "../components/FormLogin";
import NavbarAuth from "../components/NavbarAuth";

export default function Login() {
  return (
    <>
      <NavbarAuth></NavbarAuth>
      <FormLogin></FormLogin>
    </>
  );
}
