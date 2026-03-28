/*  
  Todo List App — A React app for managing tasks: add items, mark them done, filter by All / Done / Not Done,
  edit title and details in a dialog, and delete with confirmation. State is handled with useReducer (ToDosProvider);
  tasks persist in localStorage. The UI uses Material UI, a gradient layout,
  and toast notifications (useToast) for add, update, and delete feedback.
*/

// Style Imports
import "./App.css";

// Components imports
import ToDoList from "./project-components/to-do-list";
import ToDosProvider from "./project-components/context/initial-state";
import { ToastProvider } from "./project-components/context/toast-context";

// MUI Imports
import { createTheme, ThemeProvider } from "@mui/material/styles";

export default function App() {
  // define fontFamily
  const theme = createTheme({
    typography: {
      // Set the default font family for the entire application
      fontFamily: "main",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <ToDosProvider>
        <ToastProvider>
          <div
            className="App"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
              background: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
            }}
          >
            <ToDoList />
          </div>
        </ToastProvider>
      </ToDosProvider>
    </ThemeProvider>
  );
}
