import React, { useState, useEffect } from "react";
import "./Profile.css"
let Profile = () => {

  let [user, setUser] = useState(null);
  let [image, setImage] = useState("");

  useEffect(() => {
    let storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

   if (storedUser && storedUser.image) {
  setImage(storedUser.image);
}

  }, []);

  let handleImage = (e) => {
    let file = e.target.files[0];

    if (file) {
      let imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);

      let updatedUser = { ...user, image: imageUrl };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  if (!user) {
    return <h2>Please Login First</h2>;
  }

  return (
    <div className="profile-container">


     <div className="profile-card">
         <h2>Profile</h2>

      <img
        src={
          image
            ? image
            : "https://cdn-icons-png.flaticon.com/512/149/149071.png"    
        }
        width="150"
        height="150"
        alt="profile"
        className="profile-image"
      />

      <br /><br />

      <input 
  type="file" 
  id="uploadProfile"
  onChange={handleImage}
  style={{ display: "none" }}
/>

<label htmlFor="uploadProfile" className="upload-btn">
  Upload Profile
</label>


      <h3>Name: {user.name}</h3>
      <h3>Email: {user.email}</h3>

     </div>
    </div>
  );
};

export default Profile;


