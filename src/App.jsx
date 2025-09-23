import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { imagesArr } from '../data';
import { Header } from './components/Header';
import { Photo } from './components/Photo';
import { Controls } from './components/Controls';


function App() {
  const [images] = useState(imagesArr)
  const[currentIndex,setCurrentIndex] = useState(0)

  return (
    <div style={{width:"100%", maxWidth:"1200px", height:"85vh", backgroundColor:"lightgray", position:'relative'}} className='d-flex align-items-center justify-content-start gap-1 flex-column'>
      <Header current = {currentIndex+1} total = {images.length}/>
        <Photo imageUrl={images[currentIndex].url} imageId = {images[currentIndex].id}/>
        <Controls setCurrentIndex={setCurrentIndex} total={images.length}/>
    </div>
  )
}

export default App
