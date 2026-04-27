import { useItemsStore } from "../stores/itemsStore";
import AddItemFrom from "./AddItemFrom";
import ButtonGroup from "./ButtonGroup";

export default function Sidebar(){
const addItem = useItemsStore((state) => state.addItem);

console.log("Sidebar rendering...")
    return (
        <div className="sidebar">
            <AddItemFrom onAddItem={addItem}/>

        <ButtonGroup/>
        </div>
    )
}