import { Trash } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse"

type Todo = {
  id: number;
  text: string;
  priority: Priority //Priority est une énumération dont le type est défini ci-dessus
}

type Props = {  /*les Props sont des argument à passer à chaque fois à un composant 
    pour produir un todo spécifique */
    todo: Todo  //argument de tipe Todo
    onDelete: () => void
    isSelected: boolean /*un Props de type boolean */
    onToggleSelect:(id: number) => void
}

const TodoItem = ({todo , onDelete , isSelected , onToggleSelect} : Props) => {
  return (
    <li className="py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2" /*le text et la priorité 
               doivent être sur la même ligne */>  
            <input type="checkbox" 
              className="checkbox checkbox-primary checkbox-sm "
              /*defaultChecked */ 
              checked={isSelected}
              onChange={() => onToggleSelect(todo.id)} /*le onChange va gérer le onToggleSelect 
              au nivau de l'input */  
            />

            <span className="text-md font-bold">
              <span>{todo.text}</span>
            </span>

            <span
              className={`badge badge-sm badge-soft
              ${todo.priority === "Urgente" ? "badge-error"
                : todo.priority === "Moyenne" ? "badge-warning"
                : "badge-success" }`}>
              {todo.priority}
            </span>
          </div>

          <button 
                onClick={onDelete} 
                className="btn btn-error btn-soft">
            <Trash className="w-4 h-4"/>
          </button>
        </div>
    </li>
  )
}

export default TodoItem