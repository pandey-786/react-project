import { useState,useEffect } from "react";
import Gallery from "./Gallery";
import Norm from "./Norm";


export default function Brain(){

    const [photo,setphoto]=useState(
        JSON.parse(localStorage.getItem("photos")) || []
    );

    const [show,setshow]=useState(false);
    const [edit,setedit]=useState(null);

    async function fetching(){

        const res=await fetch(
            'https://jsonplaceholder.typicode.com/photos'
        );

        const data=await res.json();
        const arr=data.slice(0,5);

        setphoto(arr);
    }

    function handledelete(idx){

        const arr=photo.filter((value)=>{
            return idx!==value.id;
        })

        setphoto(arr);
    }

    function handlesave(id,data){

        const arr=photo.map((val)=>{

            if(val.id===id){
                return {
                    ...val,
                    ...data
                }
            }
            else{
                return val;
            }

        })

        setphoto(arr);
    }

    function handledit(id){

        const res=photo.find((val)=>{
            return val.id===id;
        })

        setedit(res);
        setshow(true);
    }

    function addPhoto(data){

        const newphoto={
            ...data,
            id:Date.now()
        };

        setphoto([...photo,newphoto]);
    }

    useEffect(()=>{
        if(localStorage.getItem("photos")==null){
            fetching();
        }
    },[])

    useEffect(()=>{
        localStorage.setItem("photos",JSON.stringify(photo));
    },[photo])

    return(
        <>
            <h1>Photo Gallery</h1>

            <button onClick={()=>{
                setedit(null);
                setshow(true);
            }}>
                Add Photo
            </button>

            {
                show==true &&
                <Norm
                    key={edit!=null ? edit.id : "add"}
                    handlesave={handlesave}
                    setedit={setedit}
                    edit={edit}
                    handledit={handledit}
                    addPhoto={addPhoto}
                    photo={photo}
                    setphoto={setphoto}
                    setshow={setshow}
                />
            }

            <Gallery
                setphoto={setphoto}
                photo={photo}
                handledelete={handledelete}
                handledit={handledit}
            />
        </>
    )
}