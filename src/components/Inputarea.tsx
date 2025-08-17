import { useState } from "react";
import Item from "./Item";


function Inputarea() {


    const [inputValue, setInputValue] = useState("");
    const [task,setTask] = useState<string[]>([]);

    function handleInputChange(newtext:string){
        setInputValue(newtext)
        return;
    }

    function addclickhandle(){
        setTask([...task, inputValue]);
        //console.log({inputValue})
        //console.log(task[1])
        return;
    }

    function deletehandle(deleteIndex:Number){
            //console.log('u delted this item:',{deleteIndex})
           // console.log('')
           // console.log('u delted this item')

           const newarray = task.filter((_,i)=>(i !== deleteIndex))

           setTask(newarray)
    }

    function edithandel(editIndex:Number, editValue:string){

        console.log('u are editing index:',{editIndex},' with value:',{editValue})
        const index =Number(editIndex)
        console.log({index})
        console.log(task[index])
        task[index] = 'edited'

        
    }

    return(
        <div>
         <ol>{task.map((taskInArray,index)=> <Item indexvalue={taskInArray} indexnumb={index} itemName={taskInArray} onDelete={()=>deletehandle(index)} onedit={()=>edithandel(index,taskInArray)}/>)}</ol>   
         <input onChange={(txt)=>handleInputChange(txt.target.value)} type="text" placeholder="Add a new task" className="add-task-input"/>
         <button onClick={addclickhandle} style={{ marginLeft: '10px'}}>Add Task</button>
        </div>
       
    )
    
}

export default Inputarea;