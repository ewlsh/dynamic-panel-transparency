import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

import { DptExtension } from './main.js';

export default class DynamicPanelTransparencyExtension extends Extension {
    enable() {
        this._dpt = new DptExtension(this);
        this._dpt.enable();
    }

    disable() {
        this._dpt?.disable();
        this._dpt = null;
    }
}
