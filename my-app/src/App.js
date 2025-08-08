import logo from './logo.svg';
import './App.css'
import { Auth } from "./components/auth"
import { db, auth } from './config/firebase'
import { useEffect, useState } from 'react';
import { getDocs, collection, addDoc, deleteDoc, updateDoc, doc } from 'firebase/firestore'

function App() {
  const [movielist, setMovieList] = useState([])
  const moviesCollectionRef = collection(db, "movies")

  // New Movie States
  const [newMovieTitle, setNewMovieTitle] = useState("")
  const [newReleaseDate, setNewReleaseDate] = useState(0)
  const [isNewMovieOscar, setIsNewMovieOscar] = useState(false)

  // New Movie States
  const [updatedTitle, setUpdatedTitle] = useState("")

  const getMovieList = async () => {

    try {
      const data = await getDocs(moviesCollectionRef)
      const filteredData = data.docs.map((doc) => ({ ...doc.data(), id: doc.id, }))
      setMovieList(filteredData)
    } catch (err) {
      console.error(err)
    }
  }

  const deleteMovie = async (id) => {
    const movieDoc = doc(db, "movies", id)
    await deleteDoc(movieDoc)
    getMovieList()
  }

  const updateMovieTitle = async (id) => {
    const movieDoc = doc(db, "movies", id)
    await updateDoc(movieDoc, { title: updatedTitle })
    getMovieList()
  }

  const onSubmitMovie = async () => {
    try {
      await addDoc(moviesCollectionRef, {
        title: newMovieTitle,
        releaseDate: newReleaseDate,
        recievedAnOscar: isNewMovieOscar,
        userId: auth?.currentUser?.uid,
      })
      getMovieList()
    }
    catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    getMovieList();
  }, [])


  return (
    <div className='App'>
      < Auth />

      <div>
        <input placeholder='Movie title...' onChange={(e) => setNewMovieTitle(e.target.value)} />
        <input placeholder='Release Date...' onChange={(e) => setNewReleaseDate(Number(e.target.value))} />
        <input type='checkbox' checked={isNewMovieOscar} onChange={(e) => setIsNewMovieOscar(e.target.checked)} />
        <label>Recieved an Oscar</label>
        <button onClick={onSubmitMovie}>Submit Movie</button>
      </div>

      <div>
        {movielist.map((movie) => (
          <div>
            <h1 style={{ color: movie.recievedAnOscar ? "green" : "red" }}>{movie.title}</h1>
            <p> Date: {movie.releaseDate} </p>

            <button onClick={() => deleteMovie(movie.id)}>Delete Movie</button>

            <input placeholder='new title...' onChange={(e) => setUpdatedTitle(e.target.value)} />
            <button onClick={() => updateMovieTitle(movie.id)}>Update Title</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App;