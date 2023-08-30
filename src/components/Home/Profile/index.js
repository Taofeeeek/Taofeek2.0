import './index.scss';
import picture from '../../../assets/images/profile-3.jpeg'

const Profile = () => {
    return (
        <div className='profile-holder'>
            <div className='profile-container'>
                <img className='profile-picture'src={picture} alt='image'/>
            </div>
        </div>
    )
}

export default Profile