function CategoryFilter({ categories,selected,onSelect }){
    return(
        <div className="filters">
            {categories.map((name) =>(
                <button
                key={name}
                className={name === selected ? "chip active" : "chip"}
                onClick={() => onSelect(name)}
                >
                    {name}

                </button>
            ))}
        </div>
    );
}
export default CategoryFilter;