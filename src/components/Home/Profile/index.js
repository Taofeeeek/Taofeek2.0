import './index.scss';
import picture from '../../../assets/images/profile-3.jpeg'
import { useState, useEffect } from 'react';

const Profile = () => {
    const [isClicked, setIsClicked] = useState(false);
    const handleClick = ()=>{
        setIsClicked(!isClicked);
    };
    return (
        <div className='profile-holder'>
            <div className={`profile-container ${isClicked ? 'clicked':''}`} onClick={handleClick}>
                <img className={`profile-picture ${isClicked ? 'clicked':''}`} src={picture} alt='profileimage'/>
            </div>
        </div>
    )
}

export default Profile