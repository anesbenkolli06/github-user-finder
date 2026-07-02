import { useEffect, useState } from "react";

function Github(){

    const [username, setUsername] = useState("")
    const [user, setUser] = useState(null)
    const [link, setLink] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    function handleInputChange(event){
        setUsername(event.target.value)
    }
    
    useEffect(()=>{
        if(username.trim() === "") {setUser(null); setLink(""); return;}
        
        fetch(`https://api.github.com/users/${username}`).then(res => {if(!res.ok){
            setError("user not found!")
            setUser(null)
        };return res.json();}).then(data => {
            console.log(data)
            setUser(data)
            setLoading(false)
        }).catch(err =>{
            setError("Something went wrong")
            setLoading(false)
        })
        
    },[username])
    
    
    
    useEffect(()=>{
        if(user && user.login){
            setLink(`https://github.com/${user.login}`)
        }
    }, [user])
    
    if(loading) return <p>Loading...</p>
    if(error) return <p>{error}</p>
    
    return(
        <>
            <div className="container">
                <div className="inputArea">
                    <input onChange={handleInputChange} value={username} type="text" placeholder="Enter Github username..."/>
                    <button disabled={!user?.login}><a target="_blank" href={link}>open on Git</a></button>
                </div>
                
                <img src={user?.avatar_url} alt={user?.login} />
                <ul>
                    <li>Username: {user?.name}</li>
                    <li>User Bio: {user?.bio ? user.bio.substring(0,100) + "..." : "no bio available"}</li>
                    <li>User Repos Number: {user?.public_repos}</li>
                    <li>User followers: {user?.followers}</li>
                </ul>
            </div>
        </>
    )
}
export default Github;