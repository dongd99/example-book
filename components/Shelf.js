export default function Shelf({title, children}){
    return(
        <section>
            <h2>{title}</h2>   
            <div className="menu-grid">{children}</div>
        </section>


    );
}