import { useSelector, useDispatch } from "react-redux";
import { changeFilter, selectNameFilter } from "../../redux/filtersSlice";
import s from "./SearchBox.module.css";

const SearchBox = () => {
  const dispatch = useDispatch();
  // Redux store'daki mevcut filtre değerini alıyoruz
  const value = useSelector(selectNameFilter);

  const handleChange = (e) => {
    // Input her değiştiğinde eylemi (action) dispatch ediyoruz
    dispatch(changeFilter(e.target.value));
  };

  return (
    <div className={s.wrapper}>
      <p className={s.label}>Find contacts by name</p>
      <input
        className={s.input}
        type="text"
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default SearchBox;