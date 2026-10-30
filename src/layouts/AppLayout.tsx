import {
    NavLink,
    Outlet
} from 'react-router';

export default function AppLayout(){
    return(
        <div>
            <header>
                <nav>
                <NavLink to="/dashboard">
                Dashboard
                </NavLink>

                <NavLink to="/products">
                Products
                </NavLink>

                <NavLink to="/stock">
                Stock
                </NavLink>

                <NavLink to="/sales/new">
                New sale
                </NavLink>

                <NavLink to="/sales">
                Sales history
                </NavLink>  
                </nav>
            </header>
            <main>
                <Outlet/>
            </main>
        </div>
    );
}