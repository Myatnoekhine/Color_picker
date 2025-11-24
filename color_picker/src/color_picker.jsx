import React, { useState } from 'react';
import './index.css'; // Make sure CSS is imported

function ColorPicker() {
    const [color, setColor] = useState('#FFFFFF');

    function handleColorChange(event) {
        setColor(event.target.value);
    }

    return (
        <div className='color_picker_container'>
            <h1>Color Picker</h1>
            <div className='color_display' style={{ backgroundColor: color }}>
                <p>Selected color: {color}</p>
            </div>
            <label className='label'>Select a color:</label>
            <input type='color' value={color} onChange={handleColorChange} />
        </div>
    );
}

export default ColorPicker;
