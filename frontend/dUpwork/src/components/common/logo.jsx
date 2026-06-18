import app_logo_img from '../../assets/icons/app-logo.png'
import { Link } from 'react-router-dom';
import '../../styles/logo.css';

const Logo = ({ size }) => {
  return (
    <div>
      <Link to="/">
        <img
          className='transparent-logo drop-shadow-xs drop-shadow-blue-100'
          src={app_logo_img}
          alt="dUpwork logo"
          style={{ width: `${size}px` }}
        />
      </Link>
    </div>
  )
}

export default Logo