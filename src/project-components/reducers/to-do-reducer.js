import { v4 as uuidv4 } from "uuid"; // this liabrary generate unique id for each item in the list

export default function ToDoReducerFunction(current, action) {
  switch (action.typeof) {
    case "added": {
      // define prop new task
      const newToDo = {
        id: uuidv4(),
        title: action.payload.newTitle,
        details: "Deatails about the first item",
        isCompleted: false,
      };

      const updatedToDos = [...current, newToDo];

      // Add Tasks to localStorage
      localStorage.setItem("tasks", JSON.stringify(updatedToDos));

      return updatedToDos;
    }

    case "deleted": {
      const updatedToDos = current.filter((e) => {
        return e.id !== action.payload.id;
      });
      localStorage.setItem("tasks", JSON.stringify(updatedToDos));
      return updatedToDos;
    }

    case "updated": {
      const updatedToDos = current.map((e) => {
        if (e.id === action.payload.id) {
          return {
            ...e,
            title: action.payload.title,
            details: action.payload.details,
          };
        }
        return e;
      });

      localStorage.setItem("tasks", JSON.stringify(updatedToDos));
      return updatedToDos;
    }

    case "get": {
      let savedTask = action.payload;
      return savedTask;
    }

    case "toggle": {
      const updatedToDos = current.map((e) => {
        if (action.payload.id === e.id) {
          // This line not work because Mutation => can't edit on state by this code
          // e.isCompleted = !e.isCompleted;

          // use this way (immutable) =>
          return { ...e, isCompleted: !e.isCompleted };
        }
        return e;
      });
      localStorage.setItem("tasks", JSON.stringify(updatedToDos));
      return updatedToDos;
    }

    default: {
      throw Error("Uknown Action " + action.typeof);
    }
  }
}
