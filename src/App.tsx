import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse"

type Todo = {
  id: number;
  text: string;
  priority: Priority //Priority est une énumération dont le type est défini ci-dessus
}

function App() {

  const [input, setInput] = useState<string>("") /*guillemets bas: le type 
  et guillemets hauts: la valeur par défaut*/

  const [priority, setPriority] = useState<Priority>("Moyenne") /*guillemets bas: le type 
  et guillemets hauts: la valeur par défaut*/

  const savedTodos = localStorage.getItem("todos") /*constante qui permet de récupérer les todos */
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : []
  const [todos, setTodos] = useState<Todo[]>(initialTodos) /*nouveau todo ajouté à une liste.
  guillemets bas : le type tableau de Todo
  et guillemets hauts : la valeur par défaut un tableau contenant initialTodos */

  const [filter, setFilter] = useState<Priority | "Tous">("Tous") /* défini le filtre utilisé à l'instant t:
  Par défaut on affiche "Tous"*/ 

  useEffect(() =>{ /*il va automatiquement mettre à jour le todo qu'on va ajouter dans la liste*/
    localStorage.setItem("todos" , JSON.stringify(todos)) /*récupère la clé todos et lui passe une nouvelle valeur */
  }, [todos]) /*todos est la dépendance qui va faire exécuter la fonction à chaque fois qu'il sera ajouté */


  function addTodo() {
    if(input.trim() == "") { //on vérifi que l'input n'est pas vide
      return
    }
    const newTodo: Todo = { //on cré une constante json newTodo de type Todo qui est un vnouveau todo
      id: Date.now(), //on récupère la date de l'instant ou on cré le todo comme id (générique)
      text: input.trim(),
      priority: priority
    }
    const newTodos = [newTodo , ...todos] /* on a rajouté le nouveau todo newTodo créé au tableau todos
    créé ci-dessus et on a étendu le tableau newTodos avec tous les éléments qui s'y trouvaient déjà sans les 
    écraser */
    setTodos(newTodos)      /*on fait apel à la fonction qui permet de valoriser tous les toto ie les
    nouveaux "newTodos" et les anciens "todos" */
    setInput("")
    setPriority("Moyenne")

    console.log(newTodos)
  }


  let filteredTodos: Todo[] = []  /*je cré une variable à valeurs changeantes de type Todo avec pour valeur
  par défaut le tableau vide */
  if(filter === "Tous") {
    filteredTodos = todos /* le tableau filteredTodos créé est égal à todos le tableau stocké dans localStorage*/
  } else {
    filteredTodos = todos.filter((todo) => todo.priority === filter) /* on prend le tableau todos qui contient 
    toutes les taches, on lui applique un filtre "filter"; pour chaque todo, il va retenir celui dont priority
    est égal au filtre "filter" qu'on a choisi */
  }


  const urgentCount = todos.filter((t) => t.priority === "Urgente").length /*permet de compter le nombre de taches 
  qui sont urgentes. Pour chaque tache t il va voir si sa priorité est urgente et si c'est le cas il la compte */
  const mediumCount = todos.filter((t) => t.priority === "Moyenne").length 
  const lowCount = todos.filter((t) => t.priority === "Basse").length 
  const totalCount = todos.length 

  function deleteTodo(id: number) {
    const newTodos = todos.filter((todo) => todo.id !== id)
    setTodos(newTodos)

  }

  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set()) /*collection ou tableau qui
   contient des valeurs uniques. Set de type number est initialisé à vide Set() */

   function toggleSelectTodo(id: number) {  /*prend l'id de l'élément qui a été sélectionné */
    const newSelected = new Set(selectedTodos) /*je cré une nouvelle collection en lui passant la collection
     de départ selectedTodos */
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedTodos(newSelected) /*je prend le setSelectedTodos pour remettre à jour la collection avec
     le newSelected */
   }

  function finishSelected() {
    const newTodos = todos.filter((todo) => {
      if (selectedTodos.has(todo.id)) {
        return false /*permet d'enlever les tâches qui ont été sélectionnées */
      } else {
        return true
      }
    })

    setTodos(newTodos) /*on va remettre à jour le tableau todos */
    setSelectedTodos(new Set())  /*on va réinitialiser le tableaqu qui a été sélectionné*/
  }



  return (
      <div className="flex justify-center">
        <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
          <div className="flex gap-4">
            <input 
              type="text"
              className="input w-full"
              placeholder="Ajouter une tache..."
              value={input}
              onChange={(e) => setInput(e.target.value)} /*l'évènement onChange permet de mettre 
              à jour la variable input à travers une fonction anonyme qui va prendre pour argument 
              e qui est l'élément courant ou l'input dans lequel nous sommes ; on va passer à cette
              fonction le setInput et la nouvelle valeur sera e.target.value*/
            />

            <select 
              className="select w-full"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)} /*l'évènement onChange permet 
              de mettre à jour la variable priority à travers une fonction anonyme qui va prendre pour 
              argument e qui est l'élément courant ou l'input dans lequel nous sommes ; on va passer à 
              cette fonction le setPriority et la nouvelle valeur sera e.target.value de type Priority*/
              >
              <option value="Urgente">Urgente</option>
              <option value="Moyenne">Moyenne</option>
              <option value="Basse">Basse</option>
            </select>

            <button 
              onClick={addTodo} /* l'évènement onClick fait appel à la fonction addTodo */
              className="btn btn-primary">
              Ajouter
            </button>
            
          </div>

          <div className="space-y-2 flex-1 h-fit">
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-4">
                <button className={`btn btn-soft ${filter === "Tous" ? "btn-primary" : ""}`}
                  onClick={()=> setFilter("Tous")} /*on fait appel à setFilter qui permet de mettre à jour 
                  la variable du filtre à travers une fonction anonyme puisque c'est un setter */
                  > 
                  Tous ({totalCount})
                </button>

                <button className={`btn btn-soft ${filter === "Urgente" ? "btn-error" : ""}`}
                  onClick={()=> setFilter("Urgente")}> 
                  Urgente ({urgentCount})
                </button>

                <button className={`btn btn-soft ${filter === "Moyenne" ? "btn-warning" : ""}`}
                  onClick={()=> setFilter("Moyenne")}> 
                  Moyenne ({mediumCount})
                </button>

                <button className={`btn btn-soft ${filter === "Basse" ? "btn-success" : ""}`}
                  onClick={()=> setFilter("Basse")}> 
                  Basse ({lowCount})
                </button>
              </div>

              <button 
                  onClick={finishSelected}
                  className="btn btn-primary" 
                  disabled={selectedTodos.size == 0}
                >
                Finir la sélection ({selectedTodos.size})
              </button>
            </div>


            {filteredTodos.length > 0 ? (
              <ul className="divide-y divide-primary/20">
                {filteredTodos.map((todo) => (
                    <TodoItem /*TodoItem est déjà un li, donc on a plus besoin 
                      d'ajouter ce dernier*/
                      key={todo.id} 
                      todo={todo}
                      isSelected={selectedTodos.has(todo.id)} /*on ajoute le Props à 
                      sélection dynamique au composant */
                      onDelete={() => deleteTodo(todo.id)} /*l'appel du composant doit se 
                      faire avec une fonction anonyme qui va faire appel à deleteTodo*/
                      onToggleSelect={toggleSelectTodo}
                    /> 
                  ))
                }
                 
              </ul>
            ) : (
              <div className="flex justify-center items-center flex-col p-5">
                <div>
                  <Construction /*icone de luci-react*/ strokeWidth={1} className="w-40 h-40 test-primary"/>  
                </div>
                <p className="text-sm">Aucune tâche pour ce filtre</p>
              </div>
            )}

          </div>
        </div>
      </div>
  )
}

export default App
