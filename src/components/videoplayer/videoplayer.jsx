import React, { useRef } from 'react'
import './videoplayer.css'
import video from '../../assets/college-video.mp4'
const videoplayer = ({playState,setPlayState}) => {
    const player=useRef(null);
  const closeplayer=(e)=>{
if(e.target===player.current){
    setPlayState(false);
  }
}
  return (
    <div className={`video-player ${playState?'':'hide'}` } ref={player} onClick={closeplayer}>
        <video src={video} autoPlay muted controls/>
    </div>
  )
}

export default videoplayer