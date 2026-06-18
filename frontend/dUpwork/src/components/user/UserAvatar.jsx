import { useNavigate } from "react-router-dom";

const UserAvatar = (props) => {
    const redirect = useNavigate();
    const gotoProfile = (e) => {
        e.preventDefault();
        redirect("/profile-settings");
    }
    
    return (
    <>
        <img
            src={props.user.picture}
            alt={props.user.name}
            className="user-avatar h-10 w-10 rounded-full"
            onClick={gotoProfile}
        /> 
    </>
  )
}

export default UserAvatar
