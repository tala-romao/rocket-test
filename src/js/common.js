import setFullHeight from "./helpers/setFullHeight";
import Cursor from './components/Cursor';

export default () => {
	// Set VH variable for mobile safari 100VH. Use scss mixin fullheight()
    setFullHeight();

    const cursor = new Cursor();
    cursor.bindCursor();
}
