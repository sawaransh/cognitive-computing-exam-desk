(() => {
  const controls = new WeakMap();
  const menu = document.createElement('div');
  menu.id = 'exam-desk-options';
  menu.className = 'themed-menu';
  menu.setAttribute('role','listbox');
  menu.hidden = true;

  const supportsPopover = typeof menu.showPopover === 'function';
  if (supportsPopover) menu.popover = 'manual';
  let open = null;
  let active = -1;
  let entries = [];
  let typed = '';
  let lastTyped = 0;

  function labelFor(select) {
    const reference = select.getAttribute('aria-labelledby');
    if (reference) {
      const names = reference.split(/\s+/).map(id=>document.getElementById(id)?.textContent.trim()).filter(Boolean);
      if (names.length) return names.join(' ');
    }
    const labels = [...select.labels].flatMap(label=>[...label.childNodes])
      .filter(node=>node!==select && !node.contains(select));
    return select.getAttribute('aria-label') || labels.map(node=>node.textContent).join(' ').trim() || 'Options';
  }

  function sync(control) {
    const {select, trigger, text, name} = control;
    const current = select.selectedOptions[0]?.label;
    const value = current || 'Choose an option';
    if (text.textContent !== value) {
      text.textContent = value;
      trigger.title = value;
      trigger.setAttribute('aria-label',`${name}: ${value}`);
    }
    if (trigger.disabled !== select.disabled) trigger.disabled = select.disabled;
  }

  function enhance(select) {
    const name = labelFor(select);
    const shell = document.createElement('span');
    const trigger = document.createElement('button');
    const text = document.createElement('span');
    shell.className = 'themed-select';
    if (select.matches('#paper-picker,#lecture-picker')) shell.classList.add('themed-picker');
    trigger.type = 'button';
    trigger.className = 'select-trigger';
    trigger.setAttribute('role','combobox');
    trigger.setAttribute('aria-haspopup','listbox');
    trigger.setAttribute('aria-controls',menu.id);
    trigger.setAttribute('aria-expanded','false');
    text.className = 'select-value';
    trigger.append(text);
    select.before(shell);
    shell.append(select,trigger);
    select.hidden = true;
    select.tabIndex = -1;

    const control = {select,trigger,text,name};
    controls.set(select,control);
    sync(control);
    select.addEventListener('change',()=>sync(control));
    trigger.addEventListener('focus',()=>sync(control));
    trigger.addEventListener('click',event=>{
      event.preventDefault();
      if (open === control) closeMenu();
      else showMenu(control);
    });
    trigger.addEventListener('keydown',event=>handleKeys(event,control));
    return control;
  }

  function updateControls() {
    for (const select of document.querySelectorAll('select:not([multiple]):not([size])')) {
      sync(controls.get(select) || enhance(select));
    }
    if (open && (!open.trigger.isConnected || open.trigger.disabled || !open.trigger.getClientRects().length)) closeMenu();
  }

  function sizeMenu() {
    if (!open) return;
    const field = open.trigger.getBoundingClientRect();
    const view = window.visualViewport;
    const width = view?.width ?? innerWidth;
    const height = view?.height ?? innerHeight;
    const offsetX = view?.offsetLeft ?? 0;
    const offsetY = view?.offsetTop ?? 0;
    const above = field.top - offsetY - 14;
    const below = height + offsetY - field.bottom - 14;
    const useAbove = below < 195 && above > below;
    menu.dataset.placement = useAbove ? 'above' : 'below';
    const menuWidth = Math.min(width - 20,Math.max(field.width,210));
    const left = Math.min(offsetX + width - menuWidth - 10,Math.max(offsetX + 10,field.left));
    menu.style.left = left + 'px';
    menu.style.width = menuWidth + 'px';
    menu.style.maxHeight = Math.max(44,Math.min(320,useAbove?above:below)) + 'px';
    menu.style.top = (useAbove ? Math.max(offsetY + 8,field.top - menu.offsetHeight - 5) : field.bottom + 5) + 'px';
  }

  function setActive(index) {
    if (active >= 0) menu.children[active]?.classList.remove('is-active');
    active = index;
    const entry = menu.children[index];
    if (!entry) {
      open.trigger.removeAttribute('aria-activedescendant');
      return;
    }
    entry.classList.add('is-active');
    open.trigger.setAttribute('aria-activedescendant',entry.id);
    const view = menu.getBoundingClientRect();
    const item = entry.getBoundingClientRect();
    if (item.top < view.top) menu.scrollTop -= view.top - item.top;
    if (item.bottom > view.bottom) menu.scrollTop += item.bottom - view.bottom;
  }

  function buildMenu() {
    const {select,name} = open;
    entries = [...select.options].filter(option=>!option.hidden && !option.closest('optgroup[hidden]'));
    const fragment = document.createDocumentFragment();
    for (const [index,option] of entries.entries()) {
      const item = document.createElement('div');
      item.id = `exam-desk-option-${index}`;
      item.className = 'themed-option';
      item.dataset.index = index;
      item.setAttribute('role','option');
      item.setAttribute('aria-selected',String(option.selected));
      item.setAttribute('aria-disabled',String(disabled(option)));
      item.textContent = option.label;
      fragment.append(item);
    }
    menu.setAttribute('aria-label',name);
    menu.replaceChildren(fragment);
    sizeMenu();
    const selected = entries.findIndex(option=>option.selected && !disabled(option));
    setActive(selected < 0 ? entries.findIndex(option=>!disabled(option)) : selected);
  }

  function showMenu(control) {
    closeMenu();
    if (control.select.disabled) return;
    open = control;
    open.trigger.setAttribute('aria-expanded','true');
    const parent = open.trigger.closest('dialog') || document.body;
    parent.append(menu);
    menu.hidden = false;
    if (supportsPopover) menu.showPopover();
    buildMenu();
  }

  function closeMenu() {
    if (!open) return;
    if (supportsPopover && menu.matches(':popover-open')) menu.hidePopover();
    menu.hidden = true;
    open.trigger.setAttribute('aria-expanded','false');
    open.trigger.removeAttribute('aria-activedescendant');
    open = null;
    active = -1;
    typed = '';
  }

  function disabled(option) {
    return option.disabled || !!option.closest('optgroup[disabled]');
  }

  function choose(index) {
    const option = entries[index];
    if (!option || disabled(option)) return;
    const control = open;
    const changed = !option.selected;
    control.select.selectedIndex = option.index;
    closeMenu();
    sync(control);
    if (changed) {
      control.select.dispatchEvent(new Event('input',{bubbles:true}));
      control.select.dispatchEvent(new Event('change',{bubbles:true}));
    }
  }

  function move(direction,start=active+direction) {
    for (let index=start;index>=0 && index<entries.length;index+=direction) {
      if (disabled(entries[index])) continue;
      setActive(index);
      return;
    }
  }

  function handleKeys(event,control) {
    const {key} = event;
    if (key === 'Tab' && open === control) {
      closeMenu();
      return;
    }
    if (key === 'Escape' && open === control) {
      event.preventDefault();
      event.stopPropagation();
      closeMenu();
      return;
    }
    if (['Enter',' ','ArrowDown','ArrowUp','Home','End'].includes(key)) {
      event.preventDefault();
      if (open !== control) {
        showMenu(control);
        if (key === 'Home') move(1,0);
        if (key === 'End') move(-1,entries.length-1);
      } else if (key === 'Enter' || key === ' ') choose(active);
      else if (key === 'ArrowDown') move(1);
      else if (key === 'ArrowUp') move(-1);
      else if (key === 'Home') move(1,0);
      else move(-1,entries.length-1);
      return;
    }
    if (key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    if (open !== control) showMenu(control);
    const now = Date.now();
    typed = now - lastTyped > 600 ? key.toLowerCase() : typed + key.toLowerCase();
    lastTyped = now;
    const index = entries.findIndex(option=>!disabled(option) && option.label.toLowerCase().startsWith(typed));
    if (index >= 0) setActive(index);
  }

  menu.addEventListener('mousedown',event=>event.preventDefault());
  menu.addEventListener('click',event=>{
    const item = event.target.closest('[data-index]');
    if (item) choose(Number(item.dataset.index));
  });
  document.addEventListener('pointerdown',event=>{
    if (open && !menu.contains(event.target) && !open.trigger.contains(event.target)) closeMenu();
  });
  document.addEventListener('close',event=>{
    if (open && event.target.contains(open.trigger)) closeMenu();
  },true);
  document.addEventListener('scroll',event=>{
    if (open && !menu.contains(event.target)) sizeMenu();
  },true);
  window.addEventListener('resize',sizeMenu);
  window.visualViewport?.addEventListener('resize',sizeMenu);

  updateControls();
  new MutationObserver(changes=>{
    // Ignore the labels and menu we render. Application-owned DOM updates may change a select value.
    const external = changes.filter(change=>!menu.contains(change.target) && !change.target.parentElement?.closest('.select-trigger'));
    if (!external.length) return;
    updateControls();
    if (open && external.some(change=>open.select.contains(change.target))) buildMenu();
  }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','hidden','label','selected','value']});
})();
