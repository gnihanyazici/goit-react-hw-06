import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { nanoid } from "nanoid";
import { useDispatch } from "react-redux"; // Redux hook'u eklendi
import { addContact } from "../../redux/contactsSlice"; // Eylem eklendi
import s from "./ContactForm.module.css";

const ContactForm = () => { // Prop (onAdd) kaldırıldı
  const dispatch = useDispatch();

  const initialValues = {
    name: "",
    number: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Too Short!")
      .max(50, "Too Long!")
      .required("Required"),
    number: Yup.string()
      .min(3, "Too Short!")
      .max(50, "Too Long!")
      .required("Required"),
  });

  const handleSubmit = (values, actions) => {
    // Redux action'ı dispatch ediliyor
    dispatch(
      addContact({
        id: nanoid(),
        name: values.name,
        number: values.number,
      })
    );
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form className={s.form}>
        <div className={s.fieldGroup}>
          <label htmlFor="name" className={s.label}>Name</label>
          <Field type="text" name="name" id="name" className={s.input} />
          <ErrorMessage name="name" component="span" className={s.error} />
        </div>

        <div className={s.fieldGroup}>
          <label htmlFor="number" className={s.label}>Number</label>
          <Field type="text" name="number" id="number" className={s.input} />
          <ErrorMessage name="number" component="span" className={s.error} />
        </div>

        <button type="submit" className={s.btn}>Add contact</button>
      </Form>
    </Formik>
  );
};

export default ContactForm;