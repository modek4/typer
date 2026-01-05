import { TypeState } from "../classes/Typing";

const alt = (state: TypeState, e: KeyboardEvent): TypeState => {
  e.preventDefault();
  e.stopPropagation();
  return state;
};

export default alt;
