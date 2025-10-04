import UserProfile from "./UserProfileComponent";

const carDetails=[
{"id":1,"imageUrl":'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',"car_name":"Mazda","car_year":1992},
{"id":2, "imageUrl":'https://assets.ccbp.in/frontend/react-js/floyd-miles-img.png', "car_name":"Nissan","car_year":2010},
{"id":3,"imageUrl":'https://assets.ccbp.in/frontend/react-js/jacob-jones-img.png',"car_name":"Dodge","car_year":2009},
{"id":4, "imageUrl":'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',"car_name":"Acura","car_year":2004},
]
const App=()=>{
     return(
      <div class="card-container shadow">
        <h1 className="text-center">Car Lists</h1>
        <input type="search" className="ml-5"/>
        <ul>
          {carDetails.map((eachItem)=>(
            <UserProfile carDetails={eachItem} key={eachItem.id}/>
          ))}
        </ul>
        
      </div>
     )
}
export default App