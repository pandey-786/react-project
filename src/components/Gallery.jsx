import './gallery.css';

export default function Gallery(props){
    return(
        <div id="card">
        {
            props.photo.map((value)=>{
                return(
                    <div id="container" key={value.id}>

                        <h4>{value.title}</h4>

                        <img src={value.url} alt={value.title}/>

                        <button onClick={()=>props.handledelete(value.id)}>
                            Delete
                        </button>

                        <button onClick={()=>props.handledit(value.id)}>
                            Edit
                        </button>

                    </div>
                )
            })
        }
        </div>
    )
}