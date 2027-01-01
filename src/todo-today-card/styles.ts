import addItemForm from "./components/add-item-form/add-item-form.css?inline";
import dueButtons from "./components/due-buttons/due-buttons.css?inline";
import itemList from "./components/item-list/item-list.css?inline";
import itemRow from "./components/item-row/item-row.css?inline";
import card from "./todo-today-card.css?inline";

/** Base styles first, so that components can override them */
export const styles = [card, itemList, itemRow, dueButtons, addItemForm].join("\n");
