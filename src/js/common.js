import setFullHeight from "./helpers/setFullHeight";
import Cursor from './components/Cursor';

export default () => {
    setFullHeight(); //Set VH variable for mobile safari 100VH, use scss mixin fullheight()

    const cursor = new Cursor();
    cursor.bindCursor();
}
