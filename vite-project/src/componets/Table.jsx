import {useState} from 'react'
function TableHeader(){
    
    return(
        <thead>
        <tr>
            <td>Name</td>
            <td>URL</td>
            <td>Remove</td>
        </tr>
        </thead>
    )
}

const TableBody = (props) => {
    
    const rows = props.linkData.map((row, index) => {
        return(
            <tr key={index}>
                <td>{row.name}</td>
                <td>
                    <a href={row.URL}>{row.URL}</a>
                </td>
                <td>
                    <button onClick={() => props.removeLink
                    (index)}>Delete</button>
                </td>
            </tr>
        )
    })

    
    return(
        <tbody>{rows}</tbody>
    )
}

function Table(props){

    const handleRemove = (index) => {
        console.log("button clicked", index);
    }
    return(
        <table>
            <TableHeader />
            <TableBody linkData = {props.linkData} removeLink={handleRemove}/>
        </table>
    )
}

export default Table;