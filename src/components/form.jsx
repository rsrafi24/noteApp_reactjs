import React, { useState } from 'react'
import { X } from 'lucide-react';

const form = () => {
    const [title, setTitle] = useState("");
    const [details, setDetails] = useState("");
    const [tasks, settasks] = useState([]);

    const submitted = function submitted(e) {
        e.preventDefault();
        const newTask = [...tasks];
        newTask.push({title, details});
        settasks(newTask);
        setTitle("");
        setDetails("");
    }

    const deleteNote = (idx)=> {
        const copyTask = [...tasks];
        copyTask.splice(idx, 1);
        settasks(copyTask);
    }

    return (
        <div className="gap-4 p-3 lg:flex h-screen">
            <form onSubmit={(e) => {
                submitted(e);
            }} className="flex flex-col items-center p-10 gap-4 lg:w-1/2 h-auto">
                <h1 className="font-bold text-3xl mb-5">Notes Info</h1>

                <input 
                type="text" 
                placeholder="Write Title" 
                className="border-2 rounded outline-0 p-2 w-full" 
                value={title}
                onChange={(e)=> {
                    setTitle(e.target.value);
                }}
                />

                <textarea 
                type="text" 
                placeholder="Write Details" 
                className="border-2 rounded outline-0 p-2 w-full"
                value={details}
                onChange={(e)=> {
                    setDetails(e.target.value)
                }}
                />

                <button 
                className="bg-orange-600 text-white py-2 px-4 rounded-full cursor-pointer active:bg-black active:text-white">
                    Submit
                </button>
            </form>
            <div className="lg:w-1/2 p-10">
                <h1 className="text-center font-bold text-3xl mb-5">Your notes</h1>
                <div className="flex gap-5 flex-wrap h-full overflow-auto" id="noteBox">
                    {tasks.map(function(elem, idx) {
                        return <div key={idx} className="h-55 w-40 rounded p-4 bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRebdTxbYBr8Y62BPsd-eoJdRXgYekJzlD_7fQJy_SfKRcnxxey83zYWbQ&s=10')] bg-cover">
                            <X className="text-shadow-black relative left-28"
                            onClick={()=> {
                                deleteNote(idx)
                            }}
                            />
                            <h1 className="text-center font-bold text-xl wrap-break-word">{elem.title}</h1>
                            <p className="p-2 wrap-break-word">{elem.details}</p>
                        </div>
                    })}
                </div>
            </div>
        </div>
    )
}

export default form

