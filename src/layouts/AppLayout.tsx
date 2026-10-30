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
                </nav>
            </header>
            <main>
                <Outlet/>
            </main>
        </div>
    );
}