import "../Components/UserCard.css"
import image from "../assests/img.jpg"


function UserCard(){

    const name="Nayan Mahalle"
    const desc=`Description:${name} is the one of the Best Football Player`

    return(
        <div className="card-container">

                <p>Name:{name}</p>
                <img src={image} alt="Image not Displayed"  />
                <p>{desc}</p>
            


        </div>
    )

}

export default UserCard;