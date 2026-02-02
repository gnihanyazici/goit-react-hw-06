import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contactsSlice";
import s from "./Contact.module.css";

// name, number ve id prop olarak gelmeye devam ediyor
const Contact = ({ data: { id, name, number } }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    // Silme eylemini id ile tetikliyoruz
    dispatch(deleteContact(id));
  };

  return (
    <div className={s.container}>
      <div className={s.info}>
        <p className={s.text}>
          <span className={s.icon}>👤</span> {name}
        </p>
        <p className={s.text}>
          <span className={s.icon}>📞</span> {number}
        </p>
      </div>
      <button className={s.btn} onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
};

export default Contact;