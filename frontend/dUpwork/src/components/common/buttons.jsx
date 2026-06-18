import '../../styles/components.css'
import { Link } from 'react-router-dom';

export const Login_btn = () => {
  return (
    <>
      <Link to="/login">
        <button type="button" className="px-1 py-1 login-btn text-md text-center">
          Login
        </button>
      </Link>
    </>
  )
}

export const Signup_btn = () => {
  return (
    <>
      <Link to="/signup">
        <button type="button" className="signup-btn px-5 py-2 bg-green-800 hover:bg-green-900 text-white rounded-lg text-sm">
          Signup
        </button>
      </Link>
    </>
  )
}