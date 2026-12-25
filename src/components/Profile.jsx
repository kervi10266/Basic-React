import lionnn from '../assets/lionnn.jpg'

const Profile = () => {
  return (
    <div>
      <div className="box">
        <h1 className="head">Profile</h1>
        <div className="pp">
        <img src={lionnn} alt="A cat" width="200" />
        </div>
        <div className="info">
          <h2 className="name">John Doe</h2>
          <p className="bio">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            fringilla, nunc at commodo tincidunt, nisl nunc aliquet nunc, nec
            aliquam nisl nunc vel nunc.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
