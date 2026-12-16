import { useEffect, useId, useRef, useState, type Ref } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Content as DialogContent } from '@radix-ui/react-dialog';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export type Child = { label: string; to: string };
export type Section = { title: string; items: Child[] };
export type Item = Child & { children?: Child[]; sections?: Section[]; align?: string };

type NavProps = { navigation: Item[]; nestedEntries: Record<string, Child[]> };

function MenuLink({ entry, onClick, className }: { entry: Child; onClick?: () => void; className: string }) {
  return /^https?:\/\//.test(entry.to)
    ? <a href={entry.to} onClick={onClick} className={className}>{entry.label}</a>
    : <Link to={entry.to} onClick={onClick} className={className}>{entry.label}</Link>;
}

function MenuOptions({ item, close, nestedEntries }: {
  item: Item;
  close: () => void;
  nestedEntries: Record<string, Child[]>;
}) {
  const groups = item.sections;
  if (groups) {
    return <div className="school-nav-groups" data-columns={groups.length}>
      {groups.map(group => <section key={group.title}>
        <h3>{group.title}</h3>
        <ul>{group.items.map(entry => <li key={entry.to}><MenuLink entry={entry} onClick={close} className="school-nav-option" /></li>)}</ul>
      </section>)}
    </div>;
  }
  return <ul className="school-nav-options">
    {item.children?.map(entry => <li key={entry.to}>
      <MenuLink entry={entry} onClick={close} className="school-nav-option" />
      {nestedEntries[entry.to] && <details className="school-nav-team">
        <summary>Profesori</summary>
        <ul>{nestedEntries[entry.to].map(member => <li key={member.to}>
          <MenuLink entry={member} onClick={close} className="school-nav-option" />
        </li>)}</ul>
      </details>}
    </li>)}
  </ul>;
}

function SubmenuToggle({ item, open, panelId, onClick, buttonRef }: {
  item: Item;
  open: boolean;
  panelId: string;
  onClick: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  return <button type="button" ref={buttonRef} className="school-nav-toggle"
    aria-label={`Submeniu ${item.label}`} aria-expanded={open} aria-controls={panelId} onClick={onClick}>
    <ChevronDown size={16} aria-hidden="true" />
  </button>;
}

const register = { to: '/inscriere-cursuri-pro-erudio/', label: 'Înscrie-te' };

export function DesktopNavigation({ navigation, nestedEntries }: NavProps) {
  const id = useId();
  const [disclosure, setDisclosure] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const visible = disclosure ?? hover;
  const close = () => { setDisclosure(null); setHover(null); };

  useEffect(() => {
    if (!visible) return;
    const dismissHovered = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) close();
    };
    document.addEventListener('keydown', dismissHovered);
    return () => document.removeEventListener('keydown', dismissHovered);
  }, [visible]);

  return <nav className="school-desktop-nav" aria-label="Navigație principală"
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }}
    onKeyDown={event => {
      if (event.key !== 'Escape' || !visible) return;
      event.preventDefault();
      event.stopPropagation();
      toggle.current?.focus({ preventScroll: true });
      close();
    }}>
    {navigation.map((item, index) => {
      const open = visible === item.label;
      const panelId = `${id}-${index}`;
      const hasMenu = Boolean(item.children || item.sections);
      return <div key={item.label} className="school-nav-item" data-mega={Boolean(item.sections)} data-align={item.align}
        onBlur={event => {
          if (open && !event.currentTarget.contains(event.relatedTarget)) close();
        }}
        onPointerEnter={event => {
          if (hasMenu && event.pointerType === 'mouse') setHover(item.label);
        }}
        onPointerLeave={event => {
          if (!event.currentTarget.querySelector('.school-nav-panel')?.contains(document.activeElement)) {
            setHover(null);
          }
        }}>
        <MenuLink entry={item} onClick={close} className="school-nav-main-link" />
        {hasMenu && <>
          <SubmenuToggle item={item} open={open} panelId={panelId} buttonRef={open ? toggle : undefined}
            onClick={() => {
              setHover(null);
              setDisclosure(disclosure === item.label ? null : item.label);
            }} />
          <div className="school-nav-panel" id={panelId} hidden={!open}>
            {open && <MenuOptions item={item} close={close} nestedEntries={nestedEntries} />}
          </div>
        </>}
      </div>;
    })}
  </nav>;
}

export function MobileNavigation({ navigation, nestedEntries }: NavProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [accordion, setAccordion] = useState<string | null>(null);
  function changeOpen(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) setAccordion(null);
  }
  const close = () => changeOpen(false);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 1280px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) changeOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [open]);

  return <Dialog open={open} onOpenChange={changeOpen}>
    <DialogTrigger asChild>
      <button type="button" className="school-mobile-trigger school-nav-toggle" aria-label="Deschide meniul">
        <Menu size={24} aria-hidden="true" />
      </button>
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay className="motion-reduce:animate-none" />
      <DialogContent className="school-mobile-menu" aria-describedby={undefined}>
        <div className="school-mobile-menu-heading">
          <DialogTitle>Navigație</DialogTitle>
          <DialogClose aria-label="Închide meniul" className="school-nav-toggle">
            <X size={22} aria-hidden="true" />
          </DialogClose>
        </div>
        <nav aria-label="Navigație mobilă">
          {navigation.map((item, index) => {
            const hasMenu = !!(item.children || item.sections);
            const expanded = accordion === item.label;
            const panelId = `${id}-${index}`;
            return <div key={item.label} className="school-mobile-entry">
              <div className="school-mobile-entry-heading">
                <MenuLink entry={item} onClick={close} className="school-nav-main-link" />
                {hasMenu && <SubmenuToggle item={item} open={expanded} panelId={panelId}
                  onClick={() => setAccordion(expanded ? null : item.label)} />}
              </div>
              {hasMenu && <div id={panelId} hidden={!expanded}>
                {expanded && <MenuOptions item={item} close={close} nestedEntries={nestedEntries} />}
              </div>}
            </div>;
          })}
          <Button asChild className="mt-4 w-full">
            <MenuLink entry={register} onClick={close} className="school-nav-register" />
          </Button>
        </nav>
      </DialogContent>
    </DialogPortal>
  </Dialog>;
}
