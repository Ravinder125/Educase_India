import { Layout } from "../components/Layout/Layout";
import profilePic from "../assets/profile.png";

const Profile = () => {
  return (
    <Layout>
      <section className="profile">
        <div className="profile-container">
          <header className="profile-header">
            <h3>Account Settings</h3>
          </header>
          <div className="profile-content">
            <div className="profile-content--top">
              <div className="profile-pic">
                <img src={profilePic} alt="Profile pic" />
              </div>

              <div className="profile-name">
                <h4>Mary Doe</h4>
                <p>Marry@Gmail.Com</p>
              </div>
            </div>

            <p className="profile-desc">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore
              fugiat quas unde vero consectetur hic totam molestiae qui cum
              officiis quisquam, ducimus eligendi id, veritatis animi commodi
              aliquam sint dolores.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Profile;
