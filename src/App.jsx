import React from 'react';
import { useState } from 'react';

const App = () => {
  const [notes, setNotes] =useState('');
  const[tasks, setTasks] = useState('');
  const[noteList, setNoteList] = useState([]);
   
  const submitHandler = (e) => {
    e.preventDefault();
    console.log('Form submitted');
    console.log(noteList);
    const newNote = [...noteList];
    newNote.push({
       notes,   tasks
    })
    setNoteList(newNote);
    setNotes('');
    setTasks('');
    
  };
  const deleteHandler = (index) => {
    const newNote=[...noteList];
    newNote.splice(index,1);
  setNoteList(newNote);
 }


  const handleTaskChange = (e) => {
    const wordCount = e.target.value.split(/\s+/).filter(Boolean).length;
    if (wordCount <= 1000) {
      setTasks(e.target.value);
    }
  };
  return (
  <div className='lg:flex  flex-col  '>
    
      <div className="absolute inset-0  h-full bg-gradient-to-r from-black via-yellow-500 to-yellow-100 opacity-30 blur-3xl z-0"></div>
    
        <form onSubmit={(e)=>{
          submitHandler(e);
        }} className=' z-10 flex items-center min-w-screen flex-col gap-5 bg-white/10 p-5 rounded-2xl shadow-lg backdrop-blur-sm border border-white/30'>
          <input
            type="text"
            value={notes}
            onChange={(e)=>{setNotes(e.target.value);}}                           
            placeholder='Enter Note Heading'
            className='py-2 px-4 w-full rounded-xl text-base transition-transform duration-300 ease-in-out hover:scale-103 bg-amber-500 text-white border-2 border-white'
          />
          <textarea
            placeholder='Enter Note Description'
            value={tasks}
            onChange={handleTaskChange}
            className='task py-2 h-32 w-full px-4 rounded-xl text-base transition-transform duration-300 ease-in-out hover:scale-103 bg-amber-500 text-white border-2 border-white'
          ></textarea>
          
          <button type='submit' className='py-2.5 px-5 rounded-lg border-none bg-blue-600 text-white font-bold cursor-pointer transition-colors duration-300 ease-in-out hover:bg-blue-700'>Add Note</button>
        </form>
        <div className='flex justify-center p-4'>
          <span className='lg:text-4xl sm:text-2xl md:text-3xl bg-gradient-to-r  from-red-500 via-violet-500 to-pink-600 font-bold bg-clip-text text-transparent text-center'>Recent Notes</span>
        </div>
        <div className='flex flex-wrap gap-5 p-10 overflow-auto'>
          {noteList.map((elem,index)=>{
            return <div key={index} className=' flex  justify-between flex-col items-start relative group h-45 p-3 w-40  bg-cover bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] rounded-2xl text-black'>
           <div>
             <h3 className='leading-tight text-xl font-bold'>{elem.notes}</h3>
            <p className='text-sm h-[100px] overflow-y-auto break-words scrollbar-thin scrollbar-webkit'>{elem.tasks}</p>
            </div>
            <button onClick={
              (index)=>deleteHandler(index)
              } className='  w-full py-1 bg-red-600/95 cursor-pointer active:scale-95 rounded-2xl font-bold hover:scale-103 hover:bg-red-500/95 text-black text-sm'>Delete</button>
           </div>
          })}
         </div>
    </div>
  
  )
}

export default App