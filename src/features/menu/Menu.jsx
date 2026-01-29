import { useLoaderData } from 'react-router-dom';
import MenuItem from './MenuItem';

function Menu() {
  const menuItems = useLoaderData();
  return (
    <ul className="divide-y divide-stone-300 px-2">
      {menuItems.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}

export default Menu;
