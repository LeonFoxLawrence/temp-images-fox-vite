import { useGlobalContext } from "./context";

const SearchForm = () => {
  const {setSearchTerm} = useGlobalContext();
    const handleSubmit = (e) => {
        e.preventDefault();
        const searchValue = e.target.elements.search.value
        if(!searchValue)return;
        const searchStr = searchValue.split(' ').join('-');
        setSearchTerm(searchStr);
    }
  return (
    <section>
      <h1 className="title">Unsplash images</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-input search-input"
          name="search"
          placeholder="medicine"
        />
        <button type="submit" className="btn">
            search
        </button>
      </form>
    </section>
  )
}
export default SearchForm
