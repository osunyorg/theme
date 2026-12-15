window.osuny = window.osuny || {};

window.osuny.CollapseTitle = function (element) {
    window.osuny.Extendable.call(this, element);
};

window.osuny.CollapseTitle.prototype = Object.create(window.osuny.Extendable.prototype);

window.osuny.CollapseTitle.prototype.toggle = function () {
    window.osuny.Extendable.prototype.toggle.call(this);
    
    this.buttons.forEach(function (button) {
        button.parentElement.classList[this.state.opened ? 'add' : 'remove']('is-open');
    }.bind(this));
};
window.osuny.page.registerComponent({
    name: 'CollapseTitle',
    selector: '.collapse',
    klass: window.osuny.CollapseTitle
});
