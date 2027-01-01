// A panel is a popover on phones and part of the page on wider screens: see phone-panel in global.css.
const wideScreen = window.matchMedia('(min-width: 48rem)')

// Links to the same page would leave it open.
export function closePanelAfterUse(panel: HTMLElement) {
    function close() {
        if (panel.matches(':popover-open')) {
            panel.hidePopover()
        }
    }

    panel.addEventListener('click', (event) => {
        if (event.target instanceof Element && event.target.closest('a')) {
            close()
        }
    })

    wideScreen.addEventListener('change', close)
}
