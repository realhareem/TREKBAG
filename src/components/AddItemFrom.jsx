import { useRef, useState } from "react";
import Button from "./Button";

export default function AddItemForm({ onAddItem }) {
    const [itemText, setItemText] = useState("");
    const inputRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        // validation
        if (!itemText.trim()) {
            alert("Item can't be empty");
            inputRef.current?.focus();
            return;
        }
        // const newItem = {
        //     id: Date.now(),
        //     name: itemText,
        //     packed: false
        // };
        onAddItem(itemText);
        setItemText("");

        // focus back after add
        inputRef.current?.focus();
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add an item</h2>

            <input
                ref={inputRef}
                value={itemText}
                onChange={(e) => setItemText(e.target.value)}
                autoFocus
            />

            <Button type="submit">Add to list</Button>
        </form>
    );
}