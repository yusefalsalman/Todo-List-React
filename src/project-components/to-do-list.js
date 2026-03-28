// MUI Imports
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import TextField from "@mui/material/TextField";

// dialogs import
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextareaAutosize from "@mui/material/TextareaAutosize";

// Project Components
import { useState, useEffect, useMemo } from "react";
import { useToDos } from "./context/initial-state";
import { useToast } from "./context/toast-context";
import ToDos from "./to-dos";
import "./componentes-style.css";

export default function ToDoList() {
  // define states
  // useReducer => this way better than handle with useState in big project
  let { toDos, toDoDispatch } = useToDos();

  // state input value
  const [inputValue, setInputValue] = useState("");

  // define state for Group buttons (All, Done, Not Done)
  const [alignment, setAlignment] = useState("left");

  // open Delete dialog state && delete Agree state
  const [deleteTaskDialog, setDeleteTaskDialog] = useState(false);
  const [deleteDialogAgree, setDeleteDialogAgree] = useState(null);

  // this state handle with dialog edit
  const [editTaskDialog, setEditTaskDialog] = useState(false);

  // show hide Toast function
  let openToast = useToast();

  // updated value state
  let [newInputValue, setNewInputValue] = useState({
    id: "",
    title: "",
    details: "",
  });

  // handle with buttons group
  function handleAlignment(e) {
    setAlignment(e.target.value);
  }

  // useEffect =>
  useEffect(() => {
    // List of Tasks Store in local storage
    // localStorage.clear(); // clear the local storage
    toDoDispatch({
      typeof: "get",
      payload: JSON.parse(localStorage.getItem("tasks") || "[]"),
    });
  }, []);

  // useMemo => use to memoize the function and return the value only if the dependencies change
  // now the notCompleted will be re-rendered only if the toDos change but not the completed
  const notCompleted = useMemo(() => {
    return toDos.filter((e) => {
      // console.log("notCompleted");
      return e.isCompleted === false;
    });
  }, [toDos]);

  const completed = useMemo(() => {
    return toDos.filter((e) => {
      // console.log("completed");
      return e.isCompleted === true;
    });
  }, [toDos]);

  // Filtering Todos
  let todosToBeRendered;

  if (alignment === "center") {
    todosToBeRendered = completed;
  } else if (alignment === "right") {
    todosToBeRendered = notCompleted;
  } else {
    todosToBeRendered = toDos;
  }

  // function to add new task
  function handleAdd() {
    toDoDispatch({ typeof: "added", payload: { newTitle: inputValue } });
    openToast("New Task Added Successfully");
    setInputValue("");
  }

  // open the delete dialog
  function openDeleteDialog(x) {
    setDeleteTaskDialog(true);
    setDeleteDialogAgree(x);
  }
  // Delete item
  function deleteItem() {
    toDoDispatch({ typeof: "deleted", payload: { id: deleteDialogAgree.id } });
    setDeleteTaskDialog(false);
    openToast("The task has been Deleted");
  }

  // Edit function
  function editItem() {
    toDoDispatch({
      typeof: "updated",
      payload: newInputValue,
    });
    setEditTaskDialog(false);
    openToast("The task has been Updated");
  }
  // open edit dialog
  function openEditDialog(x) {
    setEditTaskDialog(true);
    setNewInputValue({
      id: x.id,
      title: x.title,
      details: x.details,
    });
  }

  // define JSX for to-dos
  const toDosJSX = todosToBeRendered.map((item) => {
    return (
      <ToDos
        size="small"
        key={item.id}
        item={item}
        openDeleteDialog={openDeleteDialog}
        openEditDialog={openEditDialog}
      />
    );
  });

  return (
    <>
      {/* delete task Dialog */}
      <Dialog
        open={deleteTaskDialog}
        onClose={() => setDeleteTaskDialog(false)}
        aria-labelledby="alert-dialog-slide-title"
        keepMounted
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>
          {"Are You Sure You Want To Delete This Task?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            If You Delete It, You Won't Be Able To Get It Back.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            color="error"
            variant="contained"
            onClick={() => setDeleteTaskDialog(false)}
          >
            Disagree
          </Button>
          <Button
            color="success"
            variant="contained"
            onClick={() => deleteItem()}
          >
            Agree
          </Button>
        </DialogActions>
      </Dialog>
      {/* == delete task Dialog == */}

      {/* Edit Task Dialog */}
      <Dialog
        open={editTaskDialog}
        onClose={() => {
          setEditTaskDialog(false);
        }}
      >
        <DialogContent>
          <form id="subscription-form">
            <TextField
              autoFocus
              required
              margin="dense"
              label="Task Title"
              fullWidth
              variant="standard"
              value={newInputValue.title}
              onChange={(event) => {
                setNewInputValue({
                  ...newInputValue,
                  title: event.target.value,
                });
              }}
            />
            <TextareaAutosize
              aria-label="empty textarea"
              placeholder="Details about the task"
              style={{
                width: "100%",
                height: "100px",
                marginTop: "10px",
                outline: "none",
                border: "1px solid #777",
                borderRadius: "5px",
                resize: "none",
                overflow: "hidden",
              }}
              value={newInputValue.details}
              onChange={(event) => {
                setNewInputValue({
                  ...newInputValue,
                  details: event.target.value,
                });
              }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button
            color="error"
            variant="contained"
            onClick={() => setEditTaskDialog(false)}
          >
            Cancel
          </Button>
          <Button
            color="success"
            variant="contained"
            onClick={() => editItem()}
            disabled={newInputValue.title === ""}
          >
            Agree
          </Button>
        </DialogActions>
      </Dialog>
      {/* == Edit Task Dialog == */}

      <Container maxWidth="md">
        {/* Card Container */}
        <Card
          sx={{
            minWidth: 275,
            padding: "25px",
            boxShadow: "0 0px 5px #eee",
            backgroundColor: "#eee",
          }}
        >
          {/* Header */}
          <CardContent>
            <Typography
              variant="h4"
              component="div"
              style={{
                fontWeight: "500",
                letterSpacing: "1px",
                fontSize: "39px",
              }}
            >
              To-Do List
            </Typography>
          </CardContent>
          <Divider />
          {/* Header */}

          {/* button group */}
          <ToggleButtonGroup
            className="header-buttons"
            style={{ marginTop: "25px" }}
            value={alignment}
            exclusive
            onChange={handleAlignment}
            aria-label="text alignment"
            color="info"
            size="large"
          >
            <ToggleButton className="ToggleButton" value="left">
              All
            </ToggleButton>
            <ToggleButton
              className="ToggleButton"
              color="success"
              value="center"
            >
              Done
            </ToggleButton>
            <ToggleButton className="ToggleButton" color="error" value="right">
              Not Done
            </ToggleButton>
          </ToggleButtonGroup>
          {/* button group */}

          {/* to-dos */}
          <div className="todos">{toDosJSX}</div>
          {/* to-dos */}

          {/* inputs feilds */}
          <Grid
            className="inputs"
            container
            spacing="15px"
            style={{ marginTop: "20px" }}
          >
            {/* input */}
            <Grid size={{ xs: 12, md: 8 }}>
              <TextField
                className="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                sx={{ width: "100%" }}
                id="outlined-basic"
                label="Add new task"
                variant="outlined"
              />
            </Grid>
            {/* input */}

            {/* Add buttons */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Button
                className="add"
                color="info"
                variant="contained"
                size="large"
                sx={{ width: "100%", height: "100%" }}
                onClick={() => {
                  handleAdd();
                }}
                disabled={inputValue === ""}
              >
                Add
              </Button>
            </Grid>
            {/* == Add buttons == */}
          </Grid>
          {/* == inputs feilds == */}
        </Card>
        {/* Card Container */}
      </Container>
    </>
  );
}
