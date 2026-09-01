import Profile from "./assets/profile.jpg";

const OnGoing =(props) =>{
  console.log(props);
  
  return(
    <div className="ongo-card" style={{
      backgroundColor: "wheat",
    }}>
      <h2>{props.taskStatus}</h2>
      <h3>{props.taskName}</h3>
      <h4>{props.taskTime}</h4>
    </div>
  )
      //Name of ongoing task
      //name of completed task
      //subtask
      //start task button
}

const Body =() =>{
  return(
    <div className="body">
      <h1>Hii Gayu, Your today's Plan</h1>
      {/* <div className="Search">
       search
      </div> */}
      <div className="container">
           <OnGoing
           taskStatus="Ongoing"
           taskName="Grammar Trainning"
           taskTime="2hrs"
           />
           <OnGoing
           taskStatus="Ongoing"
           taskName="Reading"
           taskTime="1hr"
           />
           <OnGoing
           taskStatus="Ongoing"
           taskName="Assignment"
           taskTime="2hrs"
           />
           <OnGoing
           taskStatus="Completed"
           taskName="Coding"
           taskTime="2hrs"
           />
           

      </div>

    </div>
  )
}

const Header = () =>{
  return(
    <div className="header">
      <div className="logo-container">
        <img 
        className="logo" 
        src={Profile} alt="Profile" />

      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>My Profile</li>
        </ul>
      </div>
    </div>
  )
};

const ProfileCard =() =>{
  return(
    <div className="app">
        <Header/>
        <Body/>
    </div>
  )
};
export default ProfileCard;
