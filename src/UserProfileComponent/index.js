import './index.css'

const UserProfile=(props)=>{
    const {carDetails}=props;
    const {imageUrl,car_name,car_year}=carDetails
   return(
       <li className="user-card-container">
      <div className="card">
        <img src={imageUrl} className="avatar" alt="avatar" />
        <div className='carmanf'>
             <h1>{car_name} </h1>
             <p> {car_year} </p>
        </div>
      </div>
    </li>
   )
}
export default UserProfile