// MUI Pakeges
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

// Components imports
import "./componentes-style.css";
import { useToDos } from "./context/initial-state";
import { useToast } from "./context/toast-context";

export default function ToDos({ item, openDeleteDialog, openEditDialog }) {
  // show hide Toast function
  let openToast = useToast();

  // define states
  let { toDos, toDoDispatch } = useToDos();

  // Done function
  function checkDone() {
    toDoDispatch({ typeof: "toggle", payload: item });
    if (item.isCompleted === true) {
      openToast("The task has been Not Done");
    } else {
      openToast("The task has been Done");
    }
  }

  return (
    <Card
      className="card"
      sx={{
        backgroundColor: item.isCompleted ? " rgba(13, 195, 46, 0.4)" : "#ccc",
        borderRadius: "15px",
        transition: "0.1s linear",
        marginBottom: "10px",
        "&:hover": {
          paddingTop: "15px",
          paddingBottom: "15px",
        },
      }}
    >
      {/* Tasks Card */}
      <CardContent>
        {/* Grid Container */}
        <Grid container>
          {/* Define Taks */}
          <Grid size={{ xs: 12, lg: 8 }}>
            <Typography
              variant="h4"
              sx={{
                textAlign: { xs: "center", md: "left" },
                fontWeight: "300",
                textDecoration: item.isCompleted ? "line-through" : "none",
              }}
            >
              {item.title}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                textAlign: { xs: "center", md: "left" },
                fontWeight: "200",
                color: "#777",
              }}
            >
              {item.details}
            </Typography>
          </Grid>
          {/* Define Taks */}
          {/* Action buttons */}
          <Grid
            size={{ xs: 12, lg: 4 }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: { xs: "center", md: "end" },
              gap: "10px",
              padding: "10px",
            }}
          >
            {/* Check button */}
            <IconButton
              onClick={() => {
                checkDone();
              }}
              className="icon-button green"
              sx={{
                backgroundColor: item.isCompleted ? "green" : "#ccc",
                color: item.isCompleted ? "white" : "#777",
              }}
              aria-label="check"
            >
              <CheckIcon />
            </IconButton>
            {/* == Check button == */}
            {/* Delete button */}
            <IconButton
              className="icon-button red"
              aria-label="delete"
              sx={{
                color: "777",
              }}
              onClick={() => {
                openDeleteDialog(item);
              }}
            >
              <DeleteIcon />
            </IconButton>
            {/* == Delete button == */}
            {/* Edit button */}
            <IconButton
              className="icon-button orange"
              aria-label="edit"
              sx={{
                color: "777",
              }}
              onClick={() => openEditDialog(item)}
            >
              <EditIcon />
            </IconButton>
            {/* Edit button */}
          </Grid>
          {/* Action buttons */}
        </Grid>
        {/* Grid Container */}
      </CardContent>
      {/* Tasks Card */}
    </Card>
  );
}
