import { useDispatch } from 'react-redux';
import Button from '../../ui/Button';
import { decreaseItem, increaseItem } from './cartSlice';

function UpdateQuantity({ pizzaId, currentQuantity }) {
  const dispatch = useDispatch();
  const handleIncrement = () => {
    dispatch(increaseItem(pizzaId));
  };

  const handledecrement = () => {
    dispatch(decreaseItem(pizzaId));
  };
  return (
    <div className="flex items-center gap-1 md:gap-3">
      <Button type="round" onclick={handledecrement}>
        -
      </Button>
      <span className="text-sm font-medium">{currentQuantity}</span>
      <Button type="round" onclick={handleIncrement}>
        +
      </Button>
    </div>
  );
}

export default UpdateQuantity;
