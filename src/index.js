import { loadFromStorage } from './storage.js';
import { loadState } from './state.js';
import {renderTodos, renderProjects} from "./dom.js";
import './styles.css';

const { todos, projects } = loadFromStorage();
loadState(todos, projects);

renderTodos();
renderProjects();