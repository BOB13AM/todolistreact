interface ItemProps {
    itemName:string;
    onDelete: (index:Number) => void;
    onedit: (editindex: Number, editIndexText:string) => void;
    indexnumb: Number;
    indexvalue: string;
}


function Item(itemProps: ItemProps) {
    return(     
        <li>
            {itemProps.itemName}
            <button onClick={()=>itemProps.onedit(itemProps.indexnumb,itemProps.indexvalue)}>Edit</button>
            <button onClick={()=>itemProps.onDelete(itemProps.indexnumb)}>Delete</button>
        </li>
    )
}


export default Item;