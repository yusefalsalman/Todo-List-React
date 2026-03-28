import { createContext, useContext, useState } from "react";
import MySnackbar from "../mySnackBar";
import Fade from "@mui/material/Fade";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  // now the children contain All components in ToDo App
  // state for message update any thing
  const [mySnackBar, setMyBarValue] = useState({
    open: false,
    Transition: Fade,
  });

  // Message State
  let [message, setMessage] = useState("");

  function openMessage(newMessage) {
    setMyBarValue({ ...mySnackBar, open: true });
    setMessage(newMessage);
    setTimeout(() => {
      setMyBarValue({ ...mySnackBar, open: false });
    }, 3000);
  }

  return (
    <ToastContext.Provider value={openMessage}>
      <MySnackbar open={mySnackBar} message={message} />
      {children}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  return useContext(ToastContext);
};

export default ToastContext;
