export default function NavBar({ isEmpty }) {
    return (
        <nav className="NavDiv">
            <h3 className="NavUser">Hello, username</h3>
            <h1 className="NavTitle">Groceries App</h1>
            <img src="/src/assets/cart-empty.png" className="NavCart"></img>
        </nav>
    )
}