import Table from "./Table"
import Form from "./Form"
import {useState} from 'react'
function LinkContainer(){

    const [favLinks, setFavLinks] = useState([])

    const handleSubmit = (favLink) => {

        let newArray = favLinks
        newArray.push(favLink)
        console.log(newArray)
        setFavLinks(newArray)
    }

    return(
        <div>
            <h1>My Favorite Links</h1>
            <p>Add a new link with a name and URL to the table</p>
            <Table linkData={favLinks} />
            <h1>Add New</h1>
            <Form submitNewLink={handleSubmit}/>
        </div>
    )
    
}

export default LinkContainer;