import { useState } from "react";
import './form.css';

export default function Norm(props){

    const [image,setimage]=useState(
        props.edit!=null
        ? {
            title:props.edit.title,
            url:props.edit.url
        }
        : {
            title:"",
            url:""
        }
    )

    function handlechange(e){
        setimage({
            ...image,
            [e.target.name]:e.target.value
        })
    }

    function handleadd(e){
        e.preventDefault();

        if(image.title.trim()=="" || image.url.trim()==""){
            alert("input field is empty");
        }
        else{
            if(props.edit!=null){
                props.handlesave(props.edit.id,image);
            }
            else{
                props.addPhoto(image);
            }

            setimage({
                title:"",
                url:""
            })

            props.setedit(null);
            props.setshow(false);
        }
    }

    function handlecancel(){
        setimage({
            title:"",
            url:""
        })

        props.setedit(null);
        props.setshow(false);
    }

    return(
        <>
            <form onSubmit={handleadd}>

                <input
                    type="text"
                    value={image.title}
                    onChange={handlechange}
                    name="title"
                    placeholder="Enter picture title"
                />

                <input
                    type="text"
                    value={image.url}
                    name="url"
                    onChange={handlechange}
                    placeholder="Enter picture Url"
                />

                <button type="submit">
                    {props.edit!=null ? "Save" : "Add"}
                </button>

                <button type="button" onClick={handlecancel}>
                    Cancel
                </button>

            </form>
        </>
    )
}