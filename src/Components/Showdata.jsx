import React, { useEffect, useRef, useState } from "react";

export const Showproduct = ()=>{
    const [data , setData] = useState([]);
    const [page , setPage] = useState(1)
    const pageRef = useRef(0);
    const dataPerpage = 6
    const totalPage = Math.ceil(data.length / dataPerpage)

    async function fetchingProduct(){
        try {
            const response = await fetch(`https://rickandmortyapi.com/api/character`)
            
            const fetchedData = await response.json()
            console.log(fetchedData.results)
            setData(fetchedData.results)
        } catch (error) {
            console.log(error)
        }
    }

    function handleNextpage(){
        setPage((prev)=>prev+1)
    }

    function handlePrevpage(){
        setPage((prev)=>prev-1)
    }

    useEffect(()=>{
        fetchingProduct()
        pageRef.current = page
    },[page])

    const lastIndex = page*dataPerpage ; // 1 * 10 => 10
    const firstIndex = lastIndex - dataPerpage ; // 10-10  => 0
    const currentData = data.slice(firstIndex,lastIndex)


    return (
        <div>
            <h3>Current Page : {pageRef.current}</h3>
            <div className="container">
            {currentData.map((product)=>(
                <div className="card">
                    <p>Id : {product.id}</p>
                    <p>Name : {product.name}</p>
                    <p>Gender : {product.gender}</p>
                    <p>Status : {product.status}</p>
                </div>
            ))}
            </div>
            <div className="btnBox">
                <button className="btn" onClick={handlePrevpage} disabled={page===1}>Prev Page</button>
                <button className="btn" onClick={handleNextpage} disabled={page===totalPage}>Next Page</button>
            </div>
        </div>    
    )
}